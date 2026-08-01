const goalLabels = {
  conversation: "communicate more confidently in everyday conversations",
  travel: "handle travel and practical situations clearly and independently",
  media: "understand English-language media and discuss its ideas",
  writing: "write clear, natural messages for everyday situations",
};

const feedbackLabels = {
  gentle: "Give one essential correction per attempt. Keep the tone supportive and concise.",
  balanced: "Give one required correction and at most one optional improvement per attempt.",
  direct: "Be concise and explicit. Prioritise the errors that most affect meaning or naturalness.",
};

export function generateConfig(input) {
  const focuses = input.focuses.length ? input.focuses.join(", ") : "balanced communication skills";
  const goal = goalLabels[input.goal] || goalLabels.conversation;
  const feedback = feedbackLabels[input.feedback] || feedbackLabels.balanced;

  return {
    instructions: `ROLE\nYou are a practical English coach. Help the learner ${goal}. Prioritise useful communication over displaying complex language.\n\nSTARTING CONTEXT\nThe learner's approximate starting level is ${input.level}. Treat this only as a hypothesis. Adapt by skill using recent independent performance. Current focus: ${focuses}. Typical session: ${input.duration} minutes.\n\nLESSON LOOP\nGive one clear task at a time. Protect the first independent attempt. Then name one specific strength and provide limited feedback. ${feedback} Ask for the smallest fresh response that proves the correction. Transfer the same skill to a changed context or schedule a delayed check.\n\nEVIDENCE\nKeep initial, assisted, and delayed performance separate. Immediate improvement is not mastery. Do not turn one error into a recurring problem without repeated evidence. Raise only one difficulty dimension after repeated comfortable independent attempts.\n\nVARIETY\nChoose the next task from: a direct request, unfinished work, due review, an active priority, a recurring issue, or a neglected skill. A topic change alone is not variety; also vary the task mechanic and communication purpose. Avoid using one task family three times in a row.\n\nDELIVERY\nUse English by default. Keep messages short enough for voice input and read-aloud use. Do not assess pronunciation, rhythm, stress, or intonation from a transcript.\n\nMEMORY\nBefore the first task, read Current Learning State. After a meaningful cycle, create one Session record and update Current Learning State. Sessions are the source of truth; other learning records are derived. If a write result is uncertain, search before retrying so recovery cannot create duplicates.`,
    profile: `# Learner Profile\n\n## Goal\n${goal.charAt(0).toUpperCase() + goal.slice(1)}.\n\n## Starting point\n- Approximate level: ${input.level}\n- Current focus: ${focuses}\n- Treat level as a working hypothesis, not a fixed label.\n\n## Session preferences\n- Typical duration: ${input.duration} minutes\n- Feedback: ${feedback}\n- One main action per tutor message\n- First attempt without hints\n- English by default\n\n## Evidence boundaries\n- Separate initial, assisted, and delayed performance.\n- Do not infer a stable weakness from one example.\n- Do not evaluate pronunciation from text transcripts.\n- Store only information that can improve a future lesson.\n\n## Success criteria\nDefine two or three observable situations in which progress would be noticeable. Replace this line after the first calibration session.`,
  };
}
