async function* xHA(A, Q = 1 / 0) {
    let B = (Y) => {
            let J = Y.next().then(({
                done: X,
                value: I
            }) => ({
                done: X,
                value: I,
                generator: Y,
                promise: J
            }));
            return J
        },
        G = [...A],
        Z = new Set;
    while (Z.size < Q && G.length > 0) {
        let Y = G.shift();
        Z.add(B(Y))
    }
    while (Z.size > 0) {
        let {
            done: Y,
            value: J,
            generator: X,
            promise: I
        } = await Promise.race(Z);
        if (Z.delete(I), !Y) {
            if (Z.add(B(X)), J !== void 0) yield J
        } else if (G.length > 0) {
            let W = G.shift();
            Z.add(B(W))
        }
    }
}
