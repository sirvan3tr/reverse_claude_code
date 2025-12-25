var bZQ = U((kZQ) => {
    Object.defineProperty(kZQ, "__esModule", {
        value: !0
    });

    function bL4(A, Q, B) {
        let G = 0,
            Z = 5,
            Y = 0;
        return setInterval(() => {
            if (Y === 0) {
                if (G > A) {
                    if (Z *= 2, B(Z), Z > 86400) Z = 86400;
                    Y = Z
                }
            } else if (Y -= 1, Y === 0) Q();
            G = 0
        }, 1000).unref(), () => {
            G += 1
        }
    }

    function XO1(A) {
        return A !== void 0 && (A.length === 0 || A === "?" || A === "<anonymous>")
    }

    function fL4(A, Q) {
        return A === Q || XO1(A) && XO1(Q)
    }

    function vZQ(A) {
        if (A === void 0) return;
        return A.slice(-10).reduce((Q, B) => `${Q},${B.function},${B.lineno},${B.colno}`, "")
    }

    function hL4(A, Q) {
        if (Q === void 0) return;
        return vZQ(A(Q, 1))
    }
    kZQ.createRateLimiter = bL4;
    kZQ.functionNamesMatch = fL4;
    kZQ.hashFrames = vZQ;
    kZQ.hashFromStack = hL4;
    kZQ.isAnonymous = XO1
});
