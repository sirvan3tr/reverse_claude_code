function l71(A, Q) {
    let G = `This session is being continued from a previous conversation that ran out of context. The conversation is summarized below:
${vX5(A)}.`;
    if (Q) return `${G}
Please continue the conversation from where we left it off without asking the user any further questions. Continue with the last task that you were asked to work on.`;
    return G
}

