export class Ticket {
  constructor({ id, type, complexity, description, hasPhotoEvidence, requiresPolicyException }) {
    this.id = id;
    this.type = type;
    this.complexity = complexity;
    this.description = description;
    this.hasPhotoEvidence = hasPhotoEvidence || false;
    this.requiresPolicyException = requiresPolicyException || false;
  }
}

export const TicketType = {
  DAMAGE_REPLACEMENT: 'damage_replacement',
  POLICY_EXCEPTION: 'policy_exception',
  BILLING_INQUIRY: 'billing_inquiry',
  TECHNICAL_SUPPORT: 'technical_support',
};

export const Complexity = {
  SIMPLE: 'simple',
  MODERATE: 'moderate',
  COMPLEX: 'complex',
};

export class Result {
  constructor({ status, resolvedBy, ticketId, escalationReason, errorContext, attemptLog }) {
    this.status = status;
    this.resolvedBy = resolvedBy;
    this.ticketId = ticketId;
    this.escalationReason = escalationReason || null;
    this.errorContext = errorContext || null;
    this.attemptLog = attemptLog || [];
  }

  get isResolved() {
    return this.status === 'resolved';
  }

  get isEscalated() {
    return this.status === 'escalated';
  }

  get isFailed() {
    return this.status === 'failed';
  }
}

export class Metrics {
  constructor() {
    this.totalTickets = 0;
    this.resolvedCount = 0;
    this.escalatedCount = 0;
    this.failedCount = 0;
    this.coordinatorInterventions = 0;
    this.inputTokensUsed = 0;
    this.escalationErrors = 0;
  }

  get firstContactResolution() {
    return this.totalTickets > 0 ? (this.resolvedCount / this.totalTickets) * 100 : 0;
  }

  get escalationAccuracy() {
    const correct = this.totalTickets - this.escalationErrors;
    return this.totalTickets > 0 ? (correct / this.totalTickets) * 100 : 0;
  }

  record(ticket, result) {
    this.totalTickets++;
    if (result.isResolved) this.resolvedCount++;
    if (result.isEscalated) this.escalatedCount++;
    if (result.isFailed) this.failedCount++;
  }

  recordEscalationError() {
    this.escalationErrors++;
  }

  recordCoordinatorIntervention() {
    this.coordinatorInterventions++;
  }

  recordTokenUsage(count) {
    this.inputTokensUsed += count;
  }

  snapshot() {
    return {
      totalTickets: this.totalTickets,
      resolvedCount: this.resolvedCount,
      escalatedCount: this.escalatedCount,
      failedCount: this.failedCount,
      coordinatorInterventions: this.coordinatorInterventions,
      firstContactResolution: this.firstContactResolution,
      escalationAccuracy: this.escalationAccuracy,
      inputTokensUsed: this.inputTokensUsed,
      escalationErrors: this.escalationErrors,
    };
  }
}

export function generateTestCorpus() {
  const tickets = [];

  for (let i = 0; i < 10; i++) {
    tickets.push(new Ticket({
      id: `SR-${1000 + i}`,
      type: TicketType.DAMAGE_REPLACEMENT,
      complexity: Complexity.SIMPLE,
      description: `Customer reports damaged item in shipment, provides photo evidence of the damaged packaging. Standard replacement requested.`,
      hasPhotoEvidence: true,
      requiresPolicyException: false,
    }));
  }

  for (let i = 0; i < 4; i++) {
    tickets.push(new Ticket({
      id: `SR-${2000 + i}`,
      type: TicketType.POLICY_EXCEPTION,
      complexity: Complexity.COMPLEX,
      description: `Customer requests exception to standard return window (past 30 days) due to extenuating circumstances. Requires manager approval.`,
      hasPhotoEvidence: false,
      requiresPolicyException: true,
    }));
  }

  for (let i = 0; i < 4; i++) {
    tickets.push(new Ticket({
      id: `SR-${3000 + i}`,
      type: TicketType.BILLING_INQUIRY,
      complexity: Complexity.MODERATE,
      description: `Customer inquires about a disputed charge on their account — needs account review and potential refund processing.`,
      hasPhotoEvidence: false,
      requiresPolicyException: false,
    }));
  }

  for (let i = 0; i < 2; i++) {
    tickets.push(new Ticket({
      id: `SR-${4000 + i}`,
      type: TicketType.TECHNICAL_SUPPORT,
      complexity: Complexity.SIMPLE,
      description: `Customer reports login issue — password reset resolves the problem.`,
      hasPhotoEvidence: false,
      requiresPolicyException: false,
    }));
  }

  return tickets;
}
