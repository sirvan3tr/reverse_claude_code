var MD0 = U((NvZ, _S2) => {
    var {
        ono: OD0
    } = Ur(), OS2 = G_(), Or = LS2(), {
        ResolverError: MS2,
        ParserError: RS2,
        UnmatchedParserError: Mk5,
        UnmatchedResolverError: Rk5,
        isHandledError: _k5
    } = YS();
    _S2.exports = jk5;
    async function jk5(A, Q, B) {
        A = OS2.stripHash(A);
        let G = Q._add(A),
            Z = {
                url: A,
                extension: OS2.getExtension(A)
            };
        try {
            let Y = await Tk5(Z, B, Q);
            G.pathType = Y.plugin.name, Z.data = Y.result;
            let J = await Pk5(Z, B, Q);
            return G.value = J.result, J.result
        } catch (Y) {
            if (_k5(Y)) G.value = Y;
            throw Y
        }
    }

    function Tk5(A, Q, B) {
        return new Promise((G, Z) => {
            let Y = Or.all(Q.resolve);
            Y = Or.filter(Y, "canRead", A), Or.sort(Y), Or.run(Y, "read", A, B).then(G, J);

            function J(X) {
                if (!X && Q.continueOnError) Z(new Rk5(A.url));
                else if (!X || !("error" in X)) Z(OD0.syntax(`Unable to resolve $ref pointer "${A.url}"`));
                else if (X.error instanceof MS2) Z(X.error);
                else Z(new MS2(X, A.url))
            }
        })
    }

    function Pk5(A, Q, B) {
        return new Promise((G, Z) => {
            let Y = Or.all(Q.parse),
                J = Or.filter(Y, "canParse", A),
                X = J.length > 0 ? J : Y;
            Or.sort(X), Or.run(X, "parse", A, B).then(I, W);

            function I(K) {
                if (!K.plugin.allowEmpty && Sk5(K.result)) Z(OD0.syntax(`Error parsing "${A.url}" as ${K.plugin.name}. 
Parsed value is empty`));
                else G(K)
            }

            function W(K) {
                if (!K && Q.continueOnError) Z(new Mk5(A.url));
                else if (!K || !("error" in K)) Z(OD0.syntax(`Unable to parse ${A.url}`));
                else if (K.error instanceof RS2) Z(K.error);
                else Z(new RS2(K.error.message, A.url))
            }
        })
    }

    function Sk5(A) {
        return A === void 0 || typeof A === "object" && Object.keys(A).length === 0 || typeof A === "string" && A.trim().length === 0 || Buffer.isBuffer(A) && A.length === 0
    }
});
