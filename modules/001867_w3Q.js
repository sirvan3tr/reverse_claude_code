var w3Q = U((U3Q) => {
    Object.defineProperty(U3Q, "__esModule", {
        value: !0
    });
    var LL1 = CQ(),
        C3Q = new Map,
        z3Q = new Set;

    function $D4(A) {
        if (!LL1.GLOBAL_OBJ._sentryModuleMetadata) return;
        for (let Q of Object.keys(LL1.GLOBAL_OBJ._sentryModuleMetadata)) {
            let B = LL1.GLOBAL_OBJ._sentryModuleMetadata[Q];
            if (z3Q.has(Q)) continue;
            z3Q.add(Q);
            let G = A(Q);
            for (let Z of G.reverse())
                if (Z.filename) {
                    C3Q.set(Z.filename, B);
                    break
                }
        }
    }

    function $3Q(A, Q) {
        return $D4(A), C3Q.get(Q)
    }

    function UD4(A, Q) {
        try {
            Q.exception.values.forEach((B) => {
                if (!B.stacktrace) return;
                for (let G of B.stacktrace.frames || []) {
                    if (!G.filename) continue;
                    let Z = $3Q(A, G.filename);
                    if (Z) G.module_metadata = Z
                }
            })
        } catch (B) {}
    }

    function wD4(A) {
        try {
            A.exception.values.forEach((Q) => {
                if (!Q.stacktrace) return;
                for (let B of Q.stacktrace.frames || []) delete B.module_metadata
            })
        } catch (Q) {}
    }
    U3Q.addMetadataToStackFrames = UD4;
    U3Q.getMetadataForUrl = $3Q;
    U3Q.stripMetadataFromStackFrames = wD4
});
