function B47(A, Q, B, G) {
    let Z = c4A(Q),
        Y = c4A(B),
        J = encodeURIComponent(`**Bug Description**
${Y}

**Environment Info**
- Platform: ${DQ.platform}
- Terminal: ${DQ.terminal}
- Version: ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.VERSION||"unknown"}
- Feedback ID: ${A}

**Errors**
\`\`\`json
`),
        X = encodeURIComponent("\n```\n"),
        I = encodeURIComponent(`
**Note:** Error logs were truncated.
`),
        W = JSON.stringify(G),
        K = encodeURIComponent(W),
        V = `${S89}/new?title=${encodeURIComponent(Z)}&labels=user-reported,bug&body=`,
        H = e97 - V.length - J.length - X.length - I.length,
        D = "";
    if (K.length <= H) D = J + K + X;
    else {
        let F = K.substring(0, H);
        D = J + F + X + I
    }
    return `${S89}/new?title=${encodeURIComponent(Z)}&body=${D}&labels=user-reported,bug`
}
