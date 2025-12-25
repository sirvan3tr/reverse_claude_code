var _jA = U((jiB) => {
    Object.defineProperty(jiB, "__esModule", {
        value: !0
    });
    jiB.getSchemaRefs = jiB.resolveUrl = jiB.normalizeId = jiB._getFullPath = jiB.getFullPath = jiB.inlineRef = void 0;
    var yf3 = C7(),
        vf3 = Ua(),
        kf3 = OiB(),
        bf3 = new Set(["type", "format", "pattern", "maxLength", "minLength", "maxProperties", "minProperties", "maxItems", "minItems", "maximum", "minimum", "uniqueItems", "multipleOf", "required", "enum", "const"]);

    function ff3(A, Q = !0) {
        if (typeof A == "boolean") return !0;
        if (Q === !0) return !t60(A);
        if (!Q) return !1;
        return MiB(A) <= Q
    }
    jiB.inlineRef = ff3;
    var hf3 = new Set(["$ref", "$recursiveRef", "$recursiveAnchor", "$dynamicRef", "$dynamicAnchor"]);

    function t60(A) {
        for (let Q in A) {
            if (hf3.has(Q)) return !0;
            let B = A[Q];
            if (Array.isArray(B) && B.some(t60)) return !0;
            if (typeof B == "object" && t60(B)) return !0
        }
        return !1
    }

    function MiB(A) {
        let Q = 0;
        for (let B in A) {
            if (B === "$ref") return 1 / 0;
            if (Q++, bf3.has(B)) continue;
            if (typeof A[B] == "object")(0, yf3.eachItem)(A[B], (G) => Q += MiB(G));
            if (Q === 1 / 0) return 1 / 0
        }
        return Q
    }

    function RiB(A, Q = "", B) {
        if (B !== !1) Q = yIA(Q);
        let G = A.parse(Q);
        return _iB(A, G)
    }
    jiB.getFullPath = RiB;

    function _iB(A, Q) {
        return A.serialize(Q).split("#")[0] + "#"
    }
    jiB._getFullPath = _iB;
    var gf3 = /#\/?$/;

    function yIA(A) {
        return A ? A.replace(gf3, "") : ""
    }
    jiB.normalizeId = yIA;

    function uf3(A, Q, B) {
        return B = yIA(B), A.resolve(Q, B)
    }
    jiB.resolveUrl = uf3;
    var mf3 = /^[a-z_][-a-z0-9._]*$/i;

    function df3(A, Q) {
        if (typeof A == "boolean") return {};
        let {
            schemaId: B,
            uriResolver: G
        } = this.opts, Z = yIA(A[B] || Q), Y = {
            "": Z
        }, J = RiB(G, Z, !1), X = {}, I = new Set;
        return kf3(A, {
            allKeys: !0
        }, (V, H, D, F) => {
            if (F === void 0) return;
            let E = J + H,
                z = Y[F];
            if (typeof V[B] == "string") z = $.call(this, V[B]);
            L.call(this, V.$anchor), L.call(this, V.$dynamicAnchor), Y[H] = z;

            function $(N) {
                let M = this.opts.uriResolver.resolve;
                if (N = yIA(z ? M(z, N) : N), I.has(N)) throw K(N);
                I.add(N);
                let R = this.refs[N];
                if (typeof R == "string") R = this.refs[R];
                if (typeof R == "object") W(V, R.schema, N);
                else if (N !== yIA(E))
                    if (N[0] === "#") W(V, X[N], N), X[N] = V;
                    else this.refs[N] = E;
                return N
            }

            function L(N) {
                if (typeof N == "string") {
                    if (!mf3.test(N)) throw Error(`invalid anchor "${N}"`);
                    $.call(this, `#${N}`)
                }
            }
        }), X;

        function W(V, H, D) {
            if (H !== void 0 && !vf3(V, H)) throw K(D)
        }

        function K(V) {
            return Error(`reference "${V}" resolves to more than one schema`)
        }
    }
    jiB.getSchemaRefs = df3
});
