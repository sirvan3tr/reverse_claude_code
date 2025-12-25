var tgA, Bd0 = (A, Q = {}) => {
        if (typeof A !== "function") throw TypeError("Expected a function");
        let B, G = 0,
            Z = A.displayName || A.name || "<anonymous>",
            Y = function(...J) {
                if (tgA.set(Y, ++G), G === 1) B = A.apply(this, J), A = null;
                else if (Q.throw === !0) throw Error(`Function \`${Z}\` can only be called once`);
                return B
            };
        return H$1(Y, A), tgA.set(Y, G), Y
    },
    Gd0;
