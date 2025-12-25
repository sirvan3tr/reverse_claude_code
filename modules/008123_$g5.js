async function $g5() {
    let A = xV(),
        Q = [],
        B = 0;
    if (A.length < 1) return {
        memoryFileDetails: [],
        claudeMdTokens: 0
    };
    let G = await Promise.all(A.map(async (Z) => {
        let Y = await RyA([{
            role: "user",
            content: Z.content
        }], []);
        return {
            file: Z,
            tokens: Y || 0
        }
    }));
    for (let {
            file: Z,
            tokens: Y
        }
        of G) B += Y, Q.push({
        path: Z.path,
        type: Z.type,
        tokens: Y
    });
    return {
        claudeMdTokens: B,
        memoryFileDetails: Q
    }
}
