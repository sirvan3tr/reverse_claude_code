async function* f_0(A) {
    let B = await TC9(A, "r");
    try {
        let Z = (await B.stat()).size,
            Y = "",
            J = Buffer.alloc(4096);
        while (Z > 0) {
            let X = Math.min(4096, Z);
            Z -= X, await B.read(J, 0, X, Z);
            let W = (J.toString("utf8", 0, X) + Y).split(`
`);
            Y = W[0] || "";
            for (let K = W.length - 1; K >= 1; K--) {
                let V = W[K];
                if (V) yield V
            }
        }
        if (Y) yield Y
    } finally {
        await B.close()
    }
}
