function $y5(A) {
    let Q = Object.entries(A).filter(([B, G]) => G > WT2).map(([B, G]) => `- The "${B}" section is currently ~${G} tokens and growing long. Consider condensing it a bit while keeping all important details.`);
    if (Q.length === 0) return "";
    return `

` + Q.join(`
`)
}

