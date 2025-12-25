var am2 = U((snZ, nm2) => {
    var jn5 = /^[a-z_$][a-z0-9_$-]*$/i,
        Tn5 = pm2(),
        Pn5 = im2();
    nm2.exports = {
        add: Sn5,
        get: xn5,
        remove: yn5,
        validate: jC0
    };

    function Sn5(A, Q) {
        var B = this.RULES;
        if (B.keywords[A]) throw Error("Keyword " + A + " is already defined");
        if (!jn5.test(A)) throw Error("Keyword " + A + " is not a valid identifier");
        if (Q) {
            this.validateKeyword(Q, !0);
            var G = Q.type;
            if (Array.isArray(G))
                for (var Z = 0; Z < G.length; Z++) J(A, G[Z], Q);
            else J(A, G, Q);
            var Y = Q.metaSchema;
            if (Y) {
                if (Q.$data && this._opts.$data) Y = {
                    anyOf: [Y, {
                        $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
                    }]
                };
                Q.validateSchema = this.compile(Y, !0)
            }
        }
        B.keywords[A] = B.all[A] = !0;

        function J(X, I, W) {
            var K;
            for (var V = 0; V < B.length; V++) {
                var H = B[V];
                if (H.type == I) {
                    K = H;
                    break
                }
            }
            if (!K) K = {
                type: I,
                rules: []
            }, B.push(K);
            var D = {
                keyword: X,
                definition: W,
                custom: !0,
                code: Tn5,
                implements: W.implements
            };
            K.rules.push(D), B.custom[X] = D
        }
        return this
    }

    function xn5(A) {
        var Q = this.RULES.custom[A];
        return Q ? Q.definition : this.RULES.keywords[A] || !1
    }

    function yn5(A) {
        var Q = this.RULES;
        delete Q.keywords[A], delete Q.all[A], delete Q.custom[A];
        for (var B = 0; B < Q.length; B++) {
            var G = Q[B].rules;
            for (var Z = 0; Z < G.length; Z++)
                if (G[Z].keyword == A) {
                    G.splice(Z, 1);
                    break
                }
        }
        return this
    }

    function jC0(A, Q) {
        jC0.errors = null;
        var B = this._validateKeyword = this._validateKeyword || this.compile(Pn5, !0);
        if (B(A)) return !0;
        if (jC0.errors = B.errors, Q) throw Error("custom keyword definition is invalid: " + this.errorsText(B.errors));
        else return !1
    }
});
