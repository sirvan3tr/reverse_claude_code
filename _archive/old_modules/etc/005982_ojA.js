var ojA = U((GsB) => {
    Object.defineProperty(GsB, "__esModule", {
        value: !0
    });
    GsB.getSchemaRefs = GsB.resolveUrl = GsB.normalizeId = GsB._getFullPath = GsB.getFullPath = GsB.inlineRef = void 0;
    var vl3 = $7(),
        kl3 = Ua(),
        bl3 = erB(),
        fl3 = new Set(["type", "format", "pattern", "maxLength", "minLength", "maxProperties", "minProperties", "maxItems", "minItems", "maximum", "minimum", "uniqueItems", "multipleOf", "required", "enum", "const"]);

    function hl3(A, Q = !0) {
        if (typeof A == "boolean") return !0;
        if (Q === !0) return !r80(A);
        if (!Q) return !1;
        return AsB(A) <= Q
    }
    GsB.inlineRef = hl3;
    var gl3 = new Set(["$ref", "$recursiveRef", "$recursiveAnchor", "$dynamicRef", "$dynamicAnchor"]);

    function r80(A) {
        for (let Q in A) {
            if (gl3.has(Q)) return !0;
            let B = A[Q];
            if (Array.isArray(B) && B.some(r80)) return !0;
            if (typeof B == "object" && r80(B)) return !0
        }
        return !1
    }

    function AsB(A) {
        let Q = 0;
        for (let B in A) {
            if (B === "$ref") return 1 / 0;
            if (Q++, fl3.has(B)) continue;
            if (typeof A[B] == "object")(0, vl3.eachItem)(A[B], (G) => Q += AsB(G));
            if (Q === 1 / 0) return 1 / 0
        }
        return Q
    }

    function QsB(A, Q = "", B) {
        if (B !== !1) Q = pIA(Q);
        let G = A.parse(Q);
        return BsB(A, G)
    }
    GsB.getFullPath = QsB;

    function BsB(A, Q) {
        return A.serialize(Q).split("#")[0] + "#"
    }
    GsB._getFullPath = BsB;
    var ul3 = /#\/?$/;

    function pIA(A) {
        return A ? A.replace(ul3, "") : ""
    }
    GsB.normalizeId = pIA;

    function ml3(A, Q, B) {
        return B = pIA(B), A.resolve(Q, B)
    }
    GsB.resolveUrl = ml3;
    var dl3 = /^[a-z_][-a-z0-9._]*$/i;

    function pl3(A, Q) {
        if (typeof A == "boolean") return {};
        let {
            schemaId: B,
            uriResolver: G
        } = this.opts, Z = pIA(A[B] || Q), Y = {
            "": Z
        }, J = QsB(G, Z, !1), X = {}, I = new Set;
        return bl3(A, {
            allKeys: !0
        }, (V, H, D, F) => {
            if (F === void 0) return;
            let E = J + H,
                z = Y[F];
            if (typeof V[B] == "string") z = $.call(this, V[B]);
            L.call(this, V.$anchor), L.call(this, V.$dynamicAnchor), Y[H] = z;

            function $(N) {
                let M = this.opts.uriResolver.resolve;
                if (N = pIA(z ? M(z, N) : N), I.has(N)) throw K(N);
                I.add(N);
                let R = this.refs[N];
                if (typeof R == "string") R = this.refs[R];
                if (typeof R == "object") W(V, R.schema, N);
                else if (N !== pIA(E))
                    if (N[0] === "#") W(V, X[N], N), X[N] = V;
                    else this.refs[N] = E;
                return N
            }

            function L(N) {
                if (typeof N == "string") {
                    if (!dl3.test(N)) throw Error(`invalid anchor "${N}"`);
                    $.call(this, `#${N}`)
                }
            }
        }), X;

        function W(V, H, D) {
            if (H !== void 0 && !kl3(V, H)) throw K(D)
        }

        function K(V) {
            return Error(`reference "${V}" resolves to more than one schema`)
        }
    }
    GsB.getSchemaRefs = pl3
});
