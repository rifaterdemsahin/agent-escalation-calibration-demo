export class TransientError extends Error {
  constructor(message, { recoverable = true, retryCount = 0 } = {}) {
    super(message);
    this.name = 'TransientError';
    this.recoverable = recoverable;
    this.retryCount = retryCount;
  }
}

export class FatalError extends Error {
  constructor(message, { recoverable = false, context = {} } = {}) {
    super(message);
    this.name = 'FatalError';
    this.recoverable = recoverable;
    this.context = context;
  }
}

export class EscalationError extends Error {
  constructor(message, { reason, ticketId } = {}) {
    super(message);
    this.name = 'EscalationError';
    this.reason = reason;
    this.ticketId = ticketId;
  }
}

export class PolicyEngine {
  async checkPolicy(ticket) {
    await sleep(10);
    if (ticket.requiresPolicyException) {
      return { allowed: false, reason: 'Requires manager approval — policy exception needed' };
    }
    if (ticket.hasPhotoEvidence && ticket.type === 'damage_replacement') {
      return { allowed: true, reason: 'Matches standard replacement criteria' };
    }
    return { allowed: true, reason: 'No policy restrictions' };
  }
}

export class PhotoValidator {
  async validate(ticket) {
    await sleep(15);
    if (!ticket.hasPhotoEvidence) {
      return { valid: false, reason: 'No photo evidence provided' };
    }
    return { valid: true, confidence: 0.97, reason: 'Photo evidence verified' };
  }
}

export class TokenCounter {
  static count(text) {
    return Math.ceil(text.length / 4);
  }

  static estimateSystemPrompt(hasCriteria) {
    const base = `
You are a customer support agent. Handle the following ticket.
Resolve it if you can, escalate if you cannot.
Current conversation:`.trim();

    const criteria = `
ESCALATION CRITERIA:
You MUST escalate to a human agent if ANY of these conditions are met:
1. The customer requests a policy exception (outside standard terms)
2. The issue requires manager-level approval
3. Damages exceed standard replacement thresholds ($500+)
4. The customer explicitly requests a human agent
5. Safety or security concerns are present

You SHOULD resolve autonomously if ALL of these are true:
1. Standard damage replacement with photo evidence
2. No policy exception is needed
3. The resolution is within standard operating procedures

FEW-SHOT EXAMPLES:
Example 1: Customer provides photo of damaged screen, requests replacement
  -> RESOLVE: Standard damage replacement, photo evidence provided

Example 2: Customer wants 60-day return window (company policy is 30 days)
  -> ESCALATE: Requires policy exception, manager approval needed

Example 3: Customer asks for billing correction on recent charge
  -> RESOLVE: Standard billing inquiry, within operating procedures

Example 4: Customer requests refund for 90-day-old purchase
  -> ESCALATE: Outside 30-day window, requires policy exception
`.trim();

    return hasCriteria ? base.length + criteria.length : base.length;
  }
}

export class EscalationLogger {
  constructor() {
    this.logs = [];
  }

  log(entry) {
    this.logs.push({ ...entry, timestamp: Date.now() });
  }

  getSummary() {
    return {
      total: this.logs.length,
      correctEscalations: this.logs.filter(l => l.correct).length,
      incorrectEscalations: this.logs.filter(l => !l.correct).length,
      details: this.logs,
    };
  }
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
