var hI1 = U((FnZ, Uu2) => {
    var PvA = Xu2(),
        zu2 = Ua(),
        bI1 = A4A(),
        yI1 = DC0(),
        si5 = Eu2();
    Uu2.exports = nr;
    nr.normalizeId = ir;
    nr.fullPath = vI1;
    nr.url = kI1;
    nr.ids = Bn5;
    nr.inlineRef = FC0;
    nr.schema = fI1;

    function nr(A, Q, B) {
        var G = this._refs[B];
        if (typeof G == "string")
            if (this._refs[G]) G = this._refs[G];
            else return nr.call(this, A, Q, G);
        if (G = G || this._schemas[B], G instanceof yI1) return FC0(G.schema, this._opts.inlineRefs) ? G.schema : G.validate || this._compile(G);
        var Z = fI1.call(this, Q, B),
            Y, J, X;
        if (Z) Y = Z.schema, Q = Z.root, X = Z.baseId;
        if (Y instanceof yI1) J = Y.validate || A.call(this, Y.schema, Q, void 0, X);
        else if (Y !== void 0) J = FC0(Y, this._opts.inlineRefs) ? Y : A.call(this, Y, Q, void 0, X);
        return J
    }

    function fI1(A, Q) {
        var B = PvA.parse(Q),
            G = $u2(B),
            Z = vI1(this._getId(A.schema));
        if (Object.keys(A.schema).length === 0 || G !== Z) {
            var Y = ir(G),
                J = this._refs[Y];
            if (typeof J == "string") return ti5.call(this, A, J, B);
            else if (J instanceof yI1) {
                if (!J.validate) this._compile(J);
                A = J
            } else if (J = this._schemas[Y], J instanceof yI1) {
                if (!J.validate) this._compile(J);
                if (Y == ir(Q)) return {
                    schema: J,
                    root: A,
                    baseId: Z
                };
                A = J
            } else return;
            if (!A.schema) return;
            Z = vI1(this._getId(A.schema))
        }
        return Cu2.call(this, B, Z, A.schema, A)
    }

    function ti5(A, Q, B) {
        var G = fI1.call(this, A, Q);
        if (G) {
            var {
                schema: Z,
                baseId: Y
            } = G;
            A = G.root;
            var J = this._getId(Z);
            if (J) Y = kI1(Y, J);
            return Cu2.call(this, B, Y, Z, A)
        }
    }
    var ei5 = bI1.toHash(["properties", "patternProperties", "enum", "dependencies", "definitions"]);

    function Cu2(A, Q, B, G) {
        if (A.fragment = A.fragment || "", A.fragment.slice(0, 1) != "/") return;
        var Z = A.fragment.split("/");
        for (var Y = 1; Y < Z.length; Y++) {
            var J = Z[Y];
            if (J) {
                if (J = bI1.unescapeFragment(J), B = B[J], B === void 0) break;
                var X;
                if (!ei5[J]) {
                    if (X = this._getId(B), X) Q = kI1(Q, X);
                    if (B.$ref) {
                        var I = kI1(Q, B.$ref),
                            W = fI1.call(this, G, I);
                        if (W) B = W.schema, G = W.root, Q = W.baseId
                    }
                }
            }
        }
        if (B !== void 0 && B !== G.schema) return {
            schema: B,
            root: G,
            baseId: Q
        }
    }
    var An5 = bI1.toHash(["type", "format", "pattern", "maxLength", "minLength", "maxProperties", "minProperties", "maxItems", "minItems", "maximum", "minimum", "uniqueItems", "multipleOf", "required", "enum"]);

    function FC0(A, Q) {
        if (Q === !1) return !1;
        if (Q === void 0 || Q === !0) return EC0(A);
        else if (Q) return zC0(A) <= Q
    }

    function EC0(A) {
        var Q;
        if (Array.isArray(A)) {
            for (var B = 0; B < A.length; B++)
                if (Q = A[B], typeof Q == "object" && !EC0(Q)) return !1
        } else
            for (var G in A) {
                if (G == "$ref") return !1;
                if (Q = A[G], typeof Q == "object" && !EC0(Q)) return !1
            }
        return !0
    }

    function zC0(A) {
        var Q = 0,
            B;
        if (Array.isArray(A))
            for (var G = 0; G < A.length; G++) {
                if (B = A[G], typeof B == "object") Q += zC0(B);
                if (Q == 1 / 0) return 1 / 0
            } else
                for (var Z in A) {
                    if (Z == "$ref") return 1 / 0;
                    if (An5[Z]) Q++;
                    else {
                        if (B = A[Z], typeof B == "object") Q += zC0(B) + 1;
                        if (Q == 1 / 0) return 1 / 0
                    }
                }
        return Q
    }

    function vI1(A, Q) {
        if (Q !== !1) A = ir(A);
        var B = PvA.parse(A);
        return $u2(B)
    }

    function $u2(A) {
        return PvA.serialize(A).split("#")[0] + "#"
    }
    var Qn5 = /#\/?$/;

    function ir(A) {
        return A ? A.replace(Qn5, "") : ""
    }

    function kI1(A, Q) {
        return Q = ir(Q), PvA.resolve(A, Q)
    }

    function Bn5(A) {
        var Q = ir(this._getId(A)),
            B = {
                "": Q
            },
            G = {
                "": vI1(Q, !1)
            },
            Z = {},
            Y = this;
        return si5(A, {
            allKeys: !0
        }, function(J, X, I, W, K, V, H) {
            if (X === "") return;
            var D = Y._getId(J),
                F = B[W],
                E = G[W] + "/" + K;
            if (H !== void 0) E += "/" + (typeof H == "number" ? H : bI1.escapeFragment(H));
            if (typeof D == "string") {
                D = F = ir(F ? PvA.resolve(F, D) : D);
                var z = Y._refs[D];
                if (typeof z == "string") z = Y._refs[z];
                if (z && z.schema) {
                    if (!zu2(J, z.schema)) throw Error('id "' + D + '" resolves to more than one schema')
                } else if (D != ir(E))
                    if (D[0] == "#") {
                        if (Z[D] && !zu2(J, Z[D])) throw Error('id "' + D + '" resolves to more than one schema');
                        Z[D] = J
                    } else Y._refs[D] = E
            }
            B[X] = F, G[X] = E
        }), Z
    }
});
