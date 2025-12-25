function Z89(A, Q, B) {
    return `Command executed: \`${A}\`

Recent conversation context:
${Q||"No recent conversation context"}

Bash output to analyze:
${B}

Should this output be summarized? If yes, provide a summary focusing on the most relevant information.`
}
