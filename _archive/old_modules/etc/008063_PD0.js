var PD0 = U((_vZ, hS2) => {
    var CyA = OHA(),
        jD0 = Nz();

    function fS2(A, Q) {
        var B = [];
        return A[Q].forEach(function(G) {
            var Z = B.length;
            B.forEach(function(Y, J) {
                if (Y.tag === G.tag && Y.kind === G.kind && Y.multi === G.multi) Z = J
            }), B[Z] = G
        }), B
    }

    function rk5() {
        var A = {
                scalar: {},
                sequence: {},
                mapping: {},
                fallback: {},
                multi: {
                    scalar: [],
                    sequence: [],
                    mapping: [],
                    fallback: []
                }
            },
            Q, B;

        function G(Z) {
            if (Z.multi) A.multi[Z.kind].push(Z), A.multi.fallback.push(Z);
            else A[Z.kind][Z.tag] = A.fallback[Z.tag] = Z
        }
        for (Q = 0, B = arguments.length; Q < B; Q += 1) arguments[Q].forEach(G);
        return A
    }

    function TD0(A) {
        return this.extend(A)
    }
    TD0.prototype.extend = function(Q) {
        var B = [],
            G = [];
        if (Q instanceof jD0) G.push(Q);
        else if (Array.isArray(Q)) G = G.concat(Q);
        else if (Q && (Array.isArray(Q.implicit) || Array.isArray(Q.explicit))) {
            if (Q.implicit) B = B.concat(Q.implicit);
            if (Q.explicit) G = G.concat(Q.explicit)
        } else throw new CyA("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
        B.forEach(function(Y) {
            if (!(Y instanceof jD0)) throw new CyA("Specified list of YAML types (or a single Type object) contains a non-Type object.");
            if (Y.loadKind && Y.loadKind !== "scalar") throw new CyA("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
            if (Y.multi) throw new CyA("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")
        }), G.forEach(function(Y) {
            if (!(Y instanceof jD0)) throw new CyA("Specified list of YAML types (or a single Type object) contains a non-Type object.")
        });
        var Z = Object.create(TD0.prototype);
        return Z.implicit = (this.implicit || []).concat(B), Z.explicit = (this.explicit || []).concat(G), Z.compiledImplicit = fS2(Z, "implicit"), Z.compiledExplicit = fS2(Z, "explicit"), Z.compiledTypeMap = rk5(Z.compiledImplicit, Z.compiledExplicit), Z
    };
    hS2.exports = TD0
});
