var q22 = U((K8Z, w22) => {
    var bWA;
    try {
        bWA = nD()
    } catch (A) {
        bWA = LA("fs")
    }
    var i31 = Sw(),
        {
            stringify: $22,
            stripBom: U22
        } = l31();
    async function FQ5(A, Q = {}) {
        if (typeof Q === "string") Q = {
            encoding: Q
        };
        let B = Q.fs || bWA,
            G = "throws" in Q ? Q.throws : !0,
            Z = await i31.fromCallback(B.readFile)(A, Q);
        Z = U22(Z);
        let Y;
        try {
            Y = JSON.parse(Z, Q ? Q.reviver : null)
        } catch (J) {
            if (G) throw J.message = `${A}: ${J.message}`, J;
            else return null
        }
        return Y
    }
    var EQ5 = i31.fromPromise(FQ5);

    function zQ5(A, Q = {}) {
        if (typeof Q === "string") Q = {
            encoding: Q
        };
        let B = Q.fs || bWA,
            G = "throws" in Q ? Q.throws : !0;
        try {
            let Z = B.readFileSync(A, Q);
            return Z = U22(Z), JSON.parse(Z, Q.reviver)
        } catch (Z) {
            if (G) throw Z.message = `${A}: ${Z.message}`, Z;
            else return null
        }
    }
    async function CQ5(A, Q, B = {}) {
        let G = B.fs || bWA,
            Z = $22(Q, B);
        await i31.fromCallback(G.writeFile)(A, Z, B)
    }
    var $Q5 = i31.fromPromise(CQ5);

    function UQ5(A, Q, B = {}) {
        let G = B.fs || bWA,
            Z = $22(Q, B);
        return G.writeFileSync(A, Z, B)
    }
    var wQ5 = {
        readFile: EQ5,
        readFileSync: zQ5,
        writeFile: $Q5,
        writeFileSync: UQ5
    };
    w22.exports = wQ5
});
