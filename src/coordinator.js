import { Result, Metrics } from './domain.js';
import { EscalationError, TokenCounter } from './infrastructure.js';

export class Coordinator {
  constructor(subagent, metrics, escalationLogger) {
    this.subagent = subagent;
    this.metrics = metrics;
    this.escalationLogger = escalationLogger;
    this.interventions = 0;
    this.totalTokenUsage = 0;
  }

  get name() {
    return `Coordinator + ${this.subagent.name}`;
  }

  async execute(tickets) {
    const results = [];

    for (const ticket of tickets) {
      try {
        const result = await this.subagent.process(ticket);

        if (result.isFailed) {
          this.interveningHandling(ticket, result);
        }

        const isEscalationCorrect = this.evaluateEscalationCorrectness(ticket, result);
        if (!isEscalationCorrect) {
          this.metrics.recordEscalationError();
          this.escalationLogger.log({
            ticketId: ticket.id,
            expectedAction: ticket.requiresPolicyException || ticket.complexity === 'complex' ? 'escalate' : 'resolve',
            actualAction: result.isEscalated ? 'escalated' : result.isResolved ? 'resolved' : 'failed',
            correct: false,
            reason: `Incorrect handling: ${result.escalationReason || 'wrong action taken'}`,
          });
          this.metrics.recordCoordinatorIntervention();
        } else {
          this.escalationLogger.log({
            ticketId: ticket.id,
            expectedAction: ticket.requiresPolicyException || ticket.complexity === 'complex' ? 'escalate' : 'resolve',
            actualAction: result.isEscalated ? 'escalated' : result.isResolved ? 'resolved' : 'failed',
            correct: true,
          });
        }

        this.metrics.record(ticket, result);
        results.push(result);
      } catch (err) {
        this.metrics.recordCoordinatorIntervention();

        if (err instanceof EscalationError) {
          const result = new Result({
            status: 'escalated',
            resolvedBy: 'Coordinator (forced)',
            ticketId: ticket.id,
            escalationReason: err.message,
            errorContext: { error: err.name, reason: err.reason },
          });
          this.metrics.record(ticket, result);
          results.push(result);
        } else {
          const result = new Result({
            status: 'failed',
            resolvedBy: 'Coordinator (crash recovery)',
            ticketId: ticket.id,
            escalationReason: `Unhandled exception: ${err.message}`,
            errorContext: { error: err.name || 'UnhandledException', message: err.message },
          });
          this.metrics.record(ticket, result);
          results.push(result);
        }
      }
    }

    this.totalTokenUsage = this.subagent.tokenUsage || 0;
    this.metrics.recordTokenUsage(this.totalTokenUsage);

    return results;
  }

  interveningHandling(ticket, result) {
    this.metrics.recordCoordinatorIntervention();
    this.interventions++;
  }

  evaluateEscalationCorrectness(ticket, result) {
    const shouldEscalate = ticket.requiresPolicyException || ticket.complexity === 'complex';
    const shouldResolve = !shouldEscalate;

    if (shouldEscalate && result.isEscalated) return true;
    if (shouldResolve && result.isResolved) return true;
    return false;
  }
}
