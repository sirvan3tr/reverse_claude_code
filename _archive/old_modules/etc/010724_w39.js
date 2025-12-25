function w39(A) {
    return new Promise(async (Q) => {
        let B = "",
            G = new w47;
        G.on("data", (Y) => {
            B += Y.toString()
        }), await (await c3(N_.createElement(q47, null, A), {
            stdout: G
        })).waitUntilExit(), Q(B)
    })
}
