async function TW9(A, Q) {
    let [B, G] = await Promise.all([gN(), gY7()]), Z = DVQ(A), Y = Z ? `You are powered by the model named ${Z}. The exact model ID is ${A}.` : `You are powered by the model ${A}.`, J = Q && Q.length > 0 ? `Additional working directories: ${Q.join(", ")}
` : "", X = A.includes("claude-opus-4") || A.includes("claude-sonnet-4-5") || A.includes("claude-sonnet-4") ? `

Assistant knowledge cutoff is January 2025.` : "", I = `

<claude_background_info>
The most recent frontier Claude model is ${bY7} (model ID: '${fY7}').
</claude_background_info>`;
    return `Here is useful information about the environment you are running in:
<env>
Working directory: ${t1()}
Is directory a git repo: ${B?"Yes":"No"}
${J}Platform: ${DQ.platform}
OS Version: ${G}
Today's date: ${W11()}
</env>
${Y}${X}${I}
`
}
