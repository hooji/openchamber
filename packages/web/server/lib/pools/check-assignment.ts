import type { Item } from './contracts.js';

export const checkInstruction = (author: string) => `Independently verify ${author} against its brief and the last answer and correction it got. Open or run the work itself: the author's report is a claim, not evidence. If the report says that another answer or message changed the brief, name that change and do not fail the work for it. Check the result of a publish, send or delete without repeating it. Require direct evidence for pass. Give reproducible findings for fail.`;

export function assignmentOf({ key, brief, phases, acceptance, authority, linkedFinding, answer, reason }: Item) {
  return [
    `Brief of ${key}: ${brief}`, ...(phases ?? []).map(phase => `Phase ${phase.name} of ${key}: ${phase.brief}`),
    acceptance && `Acceptance of ${key}: ${acceptance}`, authority && `${key} decides: ${authority}`,
    linkedFinding && `Finding ${key} addresses: ${JSON.stringify(linkedFinding)}`,
    answer && `Owner answer to ${key}: ${answer}`, reason && `Correction asked of ${key}: ${reason}`,
  ];
}
