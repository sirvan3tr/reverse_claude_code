var HC2 = U((KC2) => {
    Object.defineProperty(KC2, "__esModule", {
        value: !0
    });
    KC2.addCommonProtos = KC2.loadProtosWithOptionsSync = KC2.loadProtosWithOptions = void 0;
    var XC2 = LA("fs"),
        IC2 = LA("path"),
        MVA = MZ1();

    function WC2(A, Q) {
        let B = A.resolvePath;
        A.resolvePath = (G, Z) => {
            if (IC2.isAbsolute(Z)) return Z;
            for (let Y of Q) {
                let J = IC2.join(Y, Z);
                try {
                    return XC2.accessSync(J, XC2.constants.R_OK), J
                } catch (X) {
                    continue
                }
            }
            return process.emitWarning(`${Z} not found in any of the include paths ${Q}`), B(G, Z)
        }
    }
    async function aw5(A, Q) {
        let B = new MVA.Root;
        if (Q = Q || {}, Q.includeDirs) {
            if (!Array.isArray(Q.includeDirs)) return Promise.reject(Error("The includeDirs option must be an array"));
            WC2(B, Q.includeDirs)
        }
        let G = await B.load(A, Q);
        return G.resolveAll(), G
    }
    KC2.loadProtosWithOptions = aw5;

    function ow5(A, Q) {
        let B = new MVA.Root;
        if (Q = Q || {}, Q.includeDirs) {
            if (!Array.isArray(Q.includeDirs)) throw Error("The includeDirs option must be an array");
            WC2(B, Q.includeDirs)
        }
        let G = B.loadSync(A, Q);
        return G.resolveAll(), G
    }
    KC2.loadProtosWithOptionsSync = ow5;

    function rw5() {
        let A = ZC2(),
            Q = sI0(),
            B = YC2(),
            G = JC2();
        MVA.common("api", A.nested.google.nested.protobuf.nested), MVA.common("descriptor", Q.nested.google.nested.protobuf.nested), MVA.common("source_context", B.nested.google.nested.protobuf.nested), MVA.common("type", G.nested.google.nested.protobuf.nested)
    }
    KC2.addCommonProtos = rw5
});
