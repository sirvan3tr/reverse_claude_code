function NV(A) {
    let Q = /^---\s*\n([\s\S]*?)---\s*\n?/,
        B = A.match(Q);
    if (!B) return {
        frontmatter: {},
        content: A
    };
    let G = B[1] || "",
        Z = A.slice(B[0].length),
        Y = {},
        J = G.split(`
`);
    for (let X of J) {
        let I = X.indexOf(":");
        if (I > 0) {
            let W = X.slice(0, I).trim(),
                K = X.slice(I + 1).trim();
            if (W) {
                let V = K.replace(/^["']|["']$/g, "");
                Y[W] = V
            }
        }
    }
    return {
        frontmatter: Y,
        content: Z
    }
}

