function vX5(A) {
    let Q = A,
        B = Q.match(/<analysis>([\s\S]*?)<\/analysis>/);
    if (B) {
        let Z = B[1] || "";
        Q = Q.replace(/<analysis>[\s\S]*?<\/analysis>/, `Analysis:
${Z.trim()}`)
    }
    let G = Q.match(/<summary>([\s\S]*?)<\/summary>/);
    if (G) {
        let Z = G[1] || "";
        Q = Q.replace(/<summary>[\s\S]*?<\/summary>/, `Summary:
${Z.trim()}`)
    }
    return Q = Q.replace(/\n\n+/g, `

`), Q.trim()
}

