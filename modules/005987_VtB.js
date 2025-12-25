var VtB = U((KtB) => {
    Object.defineProperty(KtB, "__esModule", {
        value: !0
    });
    var YTA = wR(),
        JTA = m8(),
        yn3 = $7(),
        vn3 = {
            message: ({
                params: {
                    missingProperty: A
                }
            }) => JTA.str`must have required property '${A}'`,
            params: ({
                params: {
                    missingProperty: A
                }
            }) => JTA._`{missingProperty: ${A}}`
        },
        kn3 = {
            keyword: "required",
            type: "object",
            schemaType: "array",
            $data: !0,
            error: vn3,
            code(A) {
                let {
                    gen: Q,
                    schema: B,
                    schemaCode: G,
                    data: Z,
                    $data: Y,
                    it: J
                } = A, {
                    opts: X
                } = J;
                if (!Y && B.length === 0) return;
                let I = B.length >= X.loopRequired;
                if (J.allErrors) W();
                else K();
                if (X.strictRequired) {
                    let D = A.parentSchema.properties,
                        {
                            definedProperties: F
                        } = A.it;
                    for (let E of B)
                        if ((D === null || D === void 0 ? void 0 : D[E]) === void 0 && !F.has(E)) {
                            let z = J.schemaEnv.baseId + J.errSchemaPath,
                                $ = `required property "${E}" is not defined at "${z}" (strictRequired)`;
                            (0, yn3.checkStrictMode)(J, $, J.opts.strictRequired)
                        }
                }

                function W() {
                    if (I || Y) A.block$data(JTA.nil, V);
                    else
                        for (let D of B)(0, YTA.checkReportMissingProp)(A, D)
                }

                function K() {
                    let D = Q.let("missing");
                    if (I || Y) {
                        let F = Q.let("valid", !0);
                        A.block$data(F, () => H(D, F)), A.ok(F)
                    } else Q.if((0, YTA.checkMissingProp)(A, B, D)), (0, YTA.reportMissingProp)(A, D), Q.else()
                }

                function V() {
                    Q.forOf("prop", G, (D) => {
                        A.setParams({
                            missingProperty: D
                        }), Q.if((0, YTA.noPropertyInData)(Q, Z, D, X.ownProperties), () => A.error())
                    })
                }

                function H(D, F) {
                    A.setParams({
                        missingProperty: D
                    }), Q.forOf(D, G, () => {
                        Q.assign(F, (0, YTA.propertyInData)(Q, Z, D, X.ownProperties)), Q.if((0, JTA.not)(F), () => {
                            A.error(), Q.break()
                        })
                    }, JTA.nil)
                }
            }
        };
    KtB.default = kn3
});
