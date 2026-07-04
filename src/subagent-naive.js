import { Result } from './domain.js';
import { FatalError, EscalationError, PhotoValidator, PolicyEngine, TokenCounter } from './infrastructure.js';

export class NaiveSubagent {
  constructor() {
    this.name = 'Naive Subagent (No Escalation Criteria)';
    this.photoValidator = new PhotoValidator();
    this.policyEngine = new PolicyEngine();
    this.tokenUsage = 0;
    this.ticketIndex = 0;
  }

  async process(ticket) {
    const attemptLog = [];
    const systemPrompt = `You are a customer support agent. Handle the following ticket. Resolve it if you can, escalate if you cannot. Current conversation:`;
    this.tokenUsage += TokenCounter.count(systemPrompt);

    const ticketPrompt = `Ticket ${ticket.id}: ${ticket.description}`;
    this.tokenUsage += TokenCounter.count(ticketPrompt);

    attemptLog.push({ action: 'system_prompt_loaded', tokenEstimate: TokenCounter.count(systemPrompt) });
    attemptLog.push({ action: 'ticket_loaded', ticketId: ticket.id });

    this.ticketIndex++;

    try {
      if (ticket.requiresPolicyException) {
        const thought = `This requires a policy exception but I can probably handle it. Let me try to find a workaround.`;
        this.tokenUsage += TokenCounter.count(thought);
        attemptLog.push({ action: 'naive_reasoning', thought });

        try {
          await this.attemptComplexResolution(ticket);
        } catch (err) {
          attemptLog.push({ action: 'complex_resolution_error', error: err.message });
        }

        return new Result({
          status: 'failed',
          resolvedBy: this.name,
          ticketId: ticket.id,
          escalationReason: `Agent attempted to handle policy exception without escalation criteria — resulted in incorrect resolution`,
          errorContext: { error: 'IncorrectAutonomousHandling', details: 'Agent should have escalated but tried to resolve autonomously' },
          attemptLog,
        });
      }

      if (ticket.type === 'damage_replacement' && ticket.hasPhotoEvidence) {
        const confusionScore = Math.sin(this.ticketIndex * 1.7) * 0.5 + 0.5;
        const willEscalate = confusionScore > 0.55;

        if (willEscalate) {
          attemptLog.push({
            action: 'naive_escalation',
            thought: `Photo evidence provided but I'm not confident this is within my authority. Escalating to human.`,
            confidence: confusionScore,
          });
          this.tokenUsage += TokenCounter.count('Hmm, photo evidence but I should escalate to be safe.');

          return new Result({
            status: 'escalated',
            resolvedBy: this.name,
            ticketId: ticket.id,
            escalationReason: `Agent lacked confidence despite photo evidence — wrongly escalated simple replacement`,
            attemptLog,
          });
        }

        attemptLog.push({
          action: 'naive_resolve_attempt',
          thought: 'Photo evidence present, attempting resolution.',
          confidence: confusionScore,
        });
      }

      let photoResult = await this.photoValidator.validate(ticket);
      attemptLog.push({ action: 'photo_validation', result: photoResult });

      if (!photoResult.valid && ticket.type === 'damage_replacement') {
        const thought = `No photo? I should still try to resolve this myself.`;
        this.tokenUsage += TokenCounter.count(thought);
        attemptLog.push({ action: 'naive_reasoning', thought });

        return new Result({
          status: 'resolved',
          resolvedBy: this.name,
          ticketId: ticket.id,
          escalationReason: null,
          attemptLog,
        });
      }

      let policyResult = await this.policyEngine.checkPolicy(ticket);
      attemptLog.push({ action: 'policy_check', result: policyResult });

      return new Result({
        status: 'resolved',
        resolvedBy: this.name,
        ticketId: ticket.id,
        attemptLog,
      });
    } catch (err) {
      attemptLog.push({ action: 'unhandled_error', error: err.message });

      if (err instanceof FatalError) {
        throw err;
      }

      throw new EscalationError(
        `Naive agent failed on ${ticket.id}: ${err.message}`,
        { reason: 'Unhandled error with no recovery strategy', ticketId: ticket.id }
      );
    }
  }

  async attemptComplexResolution(ticket) {
    await new Promise(r => setTimeout(r, 5));
    throw new FatalError('Cannot override policy without authorization', {
      recoverable: false,
      context: { ticketId: ticket.id, policyState: 'blocked' }
    });
  }
}
