var QdA = U((i2Q) => {
    Object.defineProperty(i2Q, "__esModule", {
        value: !0
    });

    function l2Q(A, Q = !1) {
        return !(Q || A && !A.startsWith("/") && !A.match(/^[A-Z]:/) && !A.startsWith(".") && !A.match(/^[a-zA-Z]([a-zA-Z0-9.\-+])*:\/\//)) && A !== void 0 && !A.includes("node_modules/")
    }

    function b44(A) {
        let Q = /^\s*[-]{4,}$/,
            B = /at (?:async )?(?:(.+?)\s+\()?(?:(.+):(\d+):(\d+)?|([^)]+))\)?/;
        return (G) => {
            let Z = G.match(B);
            if (Z) {
                let Y, J, X, I, W;
                if (Z[1]) {
                    X = Z[1];
                    let H = X.lastIndexOf(".");
                    if (X[H - 1] === ".") H--;
                    if (H > 0) {
                        Y = X.slice(0, H), J = X.slice(H + 1);
                        let D = Y.indexOf(".Module");
                        if (D > 0) X = X.slice(D + 1), Y = Y.slice(0, D)
                    }
                    I = void 0
                }
                if (J) I = Y, W = J;
                if (J === "<anonymous>") W = void 0, X = void 0;
                if (X === void 0) W = W || "<anonymous>", X = I ? `${I}.${W}` : W;
                let K = Z[2] && Z[2].startsWith("file://") ? Z[2].slice(7) : Z[2],
                    V = Z[5] === "native";
                if (K && K.match(/\/[A-Z]:/)) K = K.slice(1);
                if (!K && Z[5] && !V) K = Z[5];
                return {
                    filename: K,
                    module: A ? A(K) : void 0,
                    function: X,
                    lineno: parseInt(Z[3], 10) || void 0,
                    colno: parseInt(Z[4], 10) || void 0,
                    in_app: l2Q(K, V)
                }
            }
            if (G.match(Q)) return {
                filename: G
            };
            return
        }
    }
    i2Q.filenameIsInApp = l2Q;
    i2Q.node = b44
});
