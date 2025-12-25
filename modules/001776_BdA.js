var BdA = U((e2Q) => {
    Object.defineProperty(e2Q, "__esModule", {
        value: !0
    });
    var o2Q = QdA(),
        r2Q = 50,
        n2Q = /\(error: (.*)\)/,
        a2Q = /captureMessage|captureException/;

    function s2Q(...A) {
        let Q = A.sort((B, G) => B[0] - G[0]).map((B) => B[1]);
        return (B, G = 0) => {
            let Z = [],
                Y = B.split(`
`);
            for (let J = G; J < Y.length; J++) {
                let X = Y[J];
                if (X.length > 1024) continue;
                let I = n2Q.test(X) ? X.replace(n2Q, "$1") : X;
                if (I.match(/\S*Error: /)) continue;
                for (let W of Q) {
                    let K = W(I);
                    if (K) {
                        Z.push(K);
                        break
                    }
                }
                if (Z.length >= r2Q) break
            }
            return t2Q(Z)
        }
    }

    function g44(A) {
        if (Array.isArray(A)) return s2Q(...A);
        return A
    }

    function t2Q(A) {
        if (!A.length) return [];
        let Q = Array.from(A);
        if (/sentryWrapped/.test(Q[Q.length - 1].function || "")) Q.pop();
        if (Q.reverse(), a2Q.test(Q[Q.length - 1].function || "")) {
            if (Q.pop(), a2Q.test(Q[Q.length - 1].function || "")) Q.pop()
        }
        return Q.slice(0, r2Q).map((B) => ({
            ...B,
            filename: B.filename || Q[Q.length - 1].filename,
            function: B.function || "?"
        }))
    }
    var uq1 = "<anonymous>";

    function u44(A) {
        try {
            if (!A || typeof A !== "function") return uq1;
            return A.name || uq1
        } catch (Q) {
            return uq1
        }
    }

    function m44(A) {
        return [90, o2Q.node(A)]
    }
    e2Q.filenameIsInApp = o2Q.filenameIsInApp;
    e2Q.createStackParser = s2Q;
    e2Q.getFunctionName = u44;
    e2Q.nodeStackLineParser = m44;
    e2Q.stackParserFromStackParserOptions = g44;
    e2Q.stripSentryFramesAndReverse = t2Q
});
