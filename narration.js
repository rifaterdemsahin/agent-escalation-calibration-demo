export const narrationScripts = [
  {
    id: 'scene1',
    selector: '#scene-1',
    text: 'Customer Support Resolution Agent. Fifty five percent first contact resolution. Target is eighty percent. The challenge? Wrong escalation calibration.',
    duration: 8,
  },
  {
    id: 'scene2',
    selector: '#scene-2',
    text: 'Naive agent. No escalation criteria. Escalates simple damage replacements. Attempts complex policy exceptions autonomously. Wrong calibration leads to failures.',
    duration: 10,
  },
  {
    id: 'scene3',
    selector: '#scene-3',
    text: 'The solution. Explicit escalation criteria in the system prompt. Few shot examples show the agent when to escalate versus resolve autonomously. Clear guardrails.',
    duration: 10,
  },
  {
    id: 'scene4',
    selector: '#scene-4',
    text: 'The results. First contact resolution reaches eighty percent. Escalation accuracy improves dramatically. Coordinator overhead drops. The calibration works.',
    duration: 8,
  },
  {
    id: 'step-how',
    selector: '#step-how',
    text: 'How it works. The system prompt contains categorical lists. What lies within the agent autonomous domain. What requires a human backstop.',
    duration: 8,
  },
  {
    id: 'step-why',
    selector: '#step-why',
    text: 'Why it works. Explicit criteria give the model clear decision boundaries. Few shot examples demonstrate the correct pattern. The model calibrates accurately.',
    duration: 8,
  },
  {
    id: 'metrics',
    selector: '#metrics-section',
    text: 'Final metrics. First contact resolution improves from fifty five to eighty percent. Escalation accuracy from sixty five to ninety five percent. Coordinator interventions drop dramatically.',
    duration: 10,
  },
];

export function getScriptById(id) {
  return narrationScripts.find(s => s.id === id) || null;
}
