var bnB = U((vnB) => {
    Object.defineProperty(vnB, "__esModule", {
        value: !0
    });
    vnB.callRef = vnB.getValidate = void 0;
    var kg3 = SjA(),
        SnB = $R(),
        qw = P3(),
        kIA = au(),
        xnB = Y61(),
        V61 = C7(),
        bg3 = {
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
                let K = xnB.resolveRef.call(I, W, Z, B);
                if (K === void 0) throw new kg3.default(G.opts.uriResolver, Z, B);
                if (K instanceof xnB.SchemaEnv) return H(K);
                return D(K);

                function V() {
                    if (Y === W) return H61(A, J, Y, Y.$async);
                    let F = Q.scopeValue("root", {
                        ref: W
                    });
                    return H61(A, qw._`${F}.validate`, W, W.$async)
                }

                function H(F) {
                    let E = ynB(A, F);
                    H61(A, E, F, F.$async)
                }

                function D(F) {
                    let E = Q.scopeValue("schema", X.code.source === !0 ? {
                            ref: F,
                            code: (0, qw.stringify)(F)
                        } : {
                            ref: F
                        }),
                        z = Q.name("valid"),
                        $ = A.subschema({
                            schema: F,
                            dataTypes: [],
                            schemaPath: qw.nil,
                            topSchemaRef: E,
                            errSchemaPath: B
                        }, z);
                    A.mergeEvaluated($), A.ok(z)
                }
            }
        };

    function ynB(A, Q) {
        let {
            gen: B
        } = A;
        return Q.validate ? B.scopeValue("validate", {
            ref: Q.validate
        }) : qw._`${B.scopeValue("wrapper",{ref:Q})}.validate`
    }
    vnB.getValidate = ynB;

    function H61(A, Q, B, G) {
        let {
            gen: Z,
            it: Y
        } = A, {
            allErrors: J,
            schemaEnv: X,
            opts: I
        } = Y, W = I.passContext ? kIA.default.this : qw.nil;
        if (G) K();
        else V();

        function K() {
            if (!X.$async) throw Error("async schema referenced by sync schema");
            let F = Z.let("valid");
            Z.try(() => {
                if (Z.code(qw._`await ${(0,SnB.callValidateCode)(A,Q,W)}`), D(Q), !J) Z.assign(F, !0)
            }, (E) => {
                if (Z.if(qw._`!(${E} instanceof ${Y.ValidationError})`, () => Z.throw(E)), H(E), !J) Z.assign(F, !1)
            }), A.ok(F)
        }

        function V() {
            A.result((0, SnB.callValidateCode)(A, Q, W), () => D(Q), () => H(Q))
        }

        function H(F) {
            let E = qw._`${F}.errors`;
            Z.assign(kIA.default.vErrors, qw._`${kIA.default.vErrors} === null ? ${E} : ${kIA.default.vErrors}.concat(${E})`), Z.assign(kIA.default.errors, qw._`${kIA.default.vErrors}.length`)
        }

        function D(F) {
            var E;
            if (!Y.opts.unevaluated) return;
            let z = (E = B === null || B === void 0 ? void 0 : B.validate) === null || E === void 0 ? void 0 : E.evaluated;
            if (Y.props !== !0)
                if (z && !z.dynamicProps) {
                    if (z.props !== void 0) Y.props = V61.mergeEvaluated.props(Z, z.props, Y.props)
                } else {
                    let $ = Z.var("props", qw._`${F}.evaluated.props`);
                    Y.props = V61.mergeEvaluated.props(Z, $, Y.props, qw.Name)
                } if (Y.items !== !0)
                if (z && !z.dynamicItems) {
                    if (z.items !== void 0) Y.items = V61.mergeEvaluated.items(Z, z.items, Y.items)
                } else {
                    let $ = Z.var("items", qw._`${F}.evaluated.items`);
                    Y.items = V61.mergeEvaluated.items(Z, $, Y.items, qw.Name)
                }
        }
    }
    vnB.callRef = H61;
    vnB.default = bg3
});
