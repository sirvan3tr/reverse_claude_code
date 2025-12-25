var asB = U((isB) => {
    Object.defineProperty(isB, "__esModule", {
        value: !0
    });
    isB.callRef = isB.getValidate = void 0;
    var Jn3 = ejA(),
        psB = wR(),
        Mw = m8(),
        lIA = eu(),
        csB = m61(),
        c61 = $7(),
        Xn3 = {
            keyword: "$ref",
            schemaType: "string",
            code(A) {
                let {
                    gen: Q,
                    schema: B,
                    it: G
                } = A, {
                    baseId: Z,
                    schemaEnv: Y,
                    validateName: J,
                    opts: X,
                    self: I
                } = G, {
                    root: W
                } = Y;
                if ((B === "#" || B === "#/") && Z === W.baseId) return V();
                let K = csB.resolveRef.call(I, W, Z, B);
                if (K === void 0) throw new Jn3.default(G.opts.uriResolver, Z, B);
                if (K instanceof csB.SchemaEnv) return H(K);
                return D(K);

                function V() {
                    if (Y === W) return l61(A, J, Y, Y.$async);
                    let F = Q.scopeValue("root", {
                        ref: W
                    });
                    return l61(A, Mw._`${F}.validate`, W, W.$async)
                }

                function H(F) {
                    let E = lsB(A, F);
                    l61(A, E, F, F.$async)
                }

                function D(F) {
                    let E = Q.scopeValue("schema", X.code.source === !0 ? {
                            ref: F,
                            code: (0, Mw.stringify)(F)
                        } : {
                            ref: F
                        }),
                        z = Q.name("valid"),
                        $ = A.subschema({
                            schema: F,
                            dataTypes: [],
                            schemaPath: Mw.nil,
                            topSchemaRef: E,
                            errSchemaPath: B
                        }, z);
                    A.mergeEvaluated($), A.ok(z)
                }
            }
        };

    function lsB(A, Q) {
        let {
            gen: B
        } = A;
        return Q.validate ? B.scopeValue("validate", {
            ref: Q.validate
        }) : Mw._`${B.scopeValue("wrapper",{ref:Q})}.validate`
    }
    isB.getValidate = lsB;

    function l61(A, Q, B, G) {
        let {
            gen: Z,
            it: Y
        } = A, {
            allErrors: J,
            schemaEnv: X,
            opts: I
        } = Y, W = I.passContext ? lIA.default.this : Mw.nil;
        if (G) K();
        else V();

        function K() {
            if (!X.$async) throw Error("async schema referenced by sync schema");
            let F = Z.let("valid");
            Z.try(() => {
                if (Z.code(Mw._`await ${(0,psB.callValidateCode)(A,Q,W)}`), D(Q), !J) Z.assign(F, !0)
            }, (E) => {
                if (Z.if(Mw._`!(${E} instanceof ${Y.ValidationError})`, () => Z.throw(E)), H(E), !J) Z.assign(F, !1)
            }), A.ok(F)
        }

        function V() {
            A.result((0, psB.callValidateCode)(A, Q, W), () => D(Q), () => H(Q))
        }

        function H(F) {
            let E = Mw._`${F}.errors`;
            Z.assign(lIA.default.vErrors, Mw._`${lIA.default.vErrors} === null ? ${E} : ${lIA.default.vErrors}.concat(${E})`), Z.assign(lIA.default.errors, Mw._`${lIA.default.vErrors}.length`)
        }

        function D(F) {
            var E;
            if (!Y.opts.unevaluated) return;
            let z = (E = B === null || B === void 0 ? void 0 : B.validate) === null || E === void 0 ? void 0 : E.evaluated;
            if (Y.props !== !0)
                if (z && !z.dynamicProps) {
                    if (z.props !== void 0) Y.props = c61.mergeEvaluated.props(Z, z.props, Y.props)
                } else {
                    let $ = Z.var("props", Mw._`${F}.evaluated.props`);
                    Y.props = c61.mergeEvaluated.props(Z, $, Y.props, Mw.Name)
                } if (Y.items !== !0)
                if (z && !z.dynamicItems) {
                    if (z.items !== void 0) Y.items = c61.mergeEvaluated.items(Z, z.items, Y.items)
                } else {
                    let $ = Z.var("items", Mw._`${F}.evaluated.items`);
                    Y.items = c61.mergeEvaluated.items(Z, $, Y.items, Mw.Name)
                }
        }
    }
    isB.callRef = l61;
    isB.default = Xn3
});
