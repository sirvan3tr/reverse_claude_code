function ig(A) {
    let Q = /^data:image\/[a-z0-9.+_-]+;base64,/i.test(A);
    if (Q) return {
        totalLines: 1,
        truncatedContent: A,
        isImage: Q
    };
    let B = WbA();
    if (A.length <= B) return {
        totalLines: A.split(`
`).length,
        truncatedContent: A,
        isImage: Q
    };
    let G = A.slice(0, B),
        Z = A.slice(B).split(`
`).length,
        Y = `${G}

... [${Z} lines truncated] ...`;
    return {
        totalLines: A.split(`
`).length,
        truncatedContent: Y,
        isImage: Q
    }
}

