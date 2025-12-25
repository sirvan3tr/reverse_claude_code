function Gi(A) {
    let Q = [],
        B = !1;
    async function G() {
        if (B) return;
        if (Q.length === 0) return;
        B = !0;
        while (Q.length > 0) {
            let {
                args: Z,
                resolve: Y,
                reject: J,
                context: X
            } = Q.shift();
            try {
                let I = await A.apply(X, Z);
                Y(I)
            } catch (I) {
                J(I)
            }
        }
        if (B = !1, Q.length > 0) G()
    }
    return function(...Z) {
        return new Promise((Y, J) => {
            Q.push({
                args: Z,
                resolve: Y,
                reject: J,
                context: this
            }), G()
        })
    }
}

