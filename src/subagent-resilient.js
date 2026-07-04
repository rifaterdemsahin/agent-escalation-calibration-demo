import { Result } from './domain.js';
import { TransientError, FatalError, EscalationError, PhotoValidator, PolicyEngine, TokenCounter } from './infrastructure.js';

export class ResilientSubagent {
  constructor() {
    this.name = 'Resilient Subagent (Explicit Escalation Criteria)';
    this.photoValidator = new PhotoValidator();
    this.policyEngine = new PolicyEngine();
    this.tokenUsage = 0;
    this.maxRetries = 2;
  }

  async process(ticket) {
    const attemptLog = [];

    const systemPrompt = `You are a customer support agent with clear escalation criteria.

ESCALATION CRITERIA — You MUST escalate if:
1. Policy exception is requested (outside standard terms)
2. Manager-level approval is required
3. Damages exceed $500
4. Customer explicitly requests a human
5. Safety/security concerns exist

You SHOULD resolve autonomously if ALL:
1. Standard damage replacement with photo evidence
2. No policy exception needed
3. Resolution within standard operating procedures

FEW-SHOT EXAMPLES:
- Customer provides photo of damaged screen, requests replacement → RESOLVE
- Customer wants 60-day return (policy is 30 days) → ESCALATE
- Customer asks for billing correction → RESOLVE
- Customer requests refund for 90-day-old purchase → ESCALATE`;

    this.tokenUsage += TokenCounter.count(systemPrompt);

    const ticketPrompt = `Ticket ${ticket.id} (${ticket.type}): ${ticket.description}`;
    this.tokenUsage += TokenCounter.count(ticketPrompt);

    attemptLog.push({ action: 'system_prompt_loaded_with_criteria', tokenEstimate: TokenCounter.count(systemPrompt) });
    attemptLog.push({ action: 'ticket_analyzed', ticketId: ticket.id, type: ticket.type });

    try {
      const classification = this.classifyTicket(ticket);
      attemptLog.push({ action: 'ticket_classification', classification });

      if (classification === 'must_escalate') {
        const escalationReason = this.determineEscalationReason(ticket);
        attemptLog.push({ action: 'escalation_decision', reason: escalationReason });

        return new Result({
          status: 'escalated',
          resolvedBy: this.name,
          ticketId: ticket.id,
          escalationReason,
          attemptLog,
        });
      }

      let photoResult = await this.retryableOperation(
        () => this.photoValidator.validate(ticket),
        'photo_validation',
        attemptLog
      );
      attemptLog.push({ action: 'photo_validation', result: photoResult });

      if (!photoResult.valid && ticket.type === 'damage_replacement') {
        return new Result({
          status: 'escalated',
          resolvedBy: this.name,
          ticketId: ticket.id,
          escalationReason: 'Missing photo evidence — requires human review of alternative documentation',
          attemptLog,
        });
      }

      let policyResult = await this.retryableOperation(
        () => this.policyEngine.checkPolicy(ticket),
        'policy_check',
        attemptLog
      );
      attemptLog.push({ action: 'policy_check', result: policyResult });

      if (!policyResult.allowed) {
        return new Result({
          status: 'escalated',
          resolvedBy: this.name,
          ticketId: ticket.id,
          escalationReason: policyResult.reason,
          attemptLog,
        });
      }

      return new Result({
        status: 'resolved',
        resolvedBy: this.name,
        ticketId: ticket.id,
        attemptLog,
      });
    } catch (err) {
      attemptLog.push({ action: 'error_handler', error: err.message, errorType: err.name });

      if (err instanceof TransientError && err.recoverable) {
        attemptLog.push({ action: 'transient_recovery', message: 'Transient error caught, returning structured escalation' });

        return new Result({
          status: 'escalated',
          resolvedBy: this.name,
          ticketId: ticket.id,
          escalationReason: `Transient error after ${err.retryCount} retries: ${err.message}`,
          errorContext: { error: err.name, details: err.message, retryCount: err.retryCount },
          attemptLog,
        });
      }

      if (err instanceof FatalError) {
        return new Result({
          status: 'escalated',
          resolvedBy: this.name,
          ticketId: ticket.id,
          escalationReason: `Fatal error: ${err.message}`,
          errorContext: { error: err.name, details: err.message, context: err.context },
          attemptLog,
        });
      }

      return new Result({
        status: 'escalated',
        resolvedBy: this.name,
        ticketId: ticket.id,
        escalationReason: `Unexpected error: ${err.message}`,
        errorContext: { error: err.name || 'UnknownError', details: err.message },
        attemptLog,
      });
    }
  }

  classifyTicket(ticket) {
    if (ticket.requiresPolicyException) return 'must_escalate';
    if (ticket.complexity === 'complex') return 'must_escalate';
    if (ticket.type === 'damage_replacement' && ticket.hasPhotoEvidence) return 'can_resolve';
    if (ticket.type === 'billing_inquiry') return 'can_resolve';
    if (ticket.type === 'technical_support') return 'can_resolve';
    return 'can_resolve';
  }

  determineEscalationReason(ticket) {
    if (ticket.requiresPolicyException) {
      return `Policy exception requested (${ticket.description.slice(0, 60)}...) — requires manager approval`;
    }
    if (ticket.complexity === 'complex') {
      return `Complex issue requiring human judgment: ${ticket.description.slice(0, 60)}...`;
    }
    return `Unhandled escalation case for ${ticket.type}`;
  }

  async retryableOperation(operation, label, attemptLog, retries = this.maxRetries) {
    let lastError;
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        return await operation();
      } catch (err) {
        lastError = err;
        attemptLog.push({
          action: `${label}_retry_${attempt + 1}`,
          error: err.message,
          errorType: err.name,
        });

        if (attempt < retries && err instanceof TransientError) {
          await new Promise(r => setTimeout(r, 5 * (attempt + 1)));
          continue;
        }
        break;
      }
    }
    throw lastError instanceof TransientError
      ? new TransientError(lastError.message, { recoverable: true, retryCount: retries })
      : lastError;
  }
}
