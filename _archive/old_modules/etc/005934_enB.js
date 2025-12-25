var enB = U((tnB) => {
    Object.defineProperty(tnB, "__esModule", {
        value: !0
    });
    var hjA = $R(),
        gjA = P3(),
        Iu3 = C7(),
        Wu3 = {
            message: ({
                params: {
                    missingProperty: A
                }
            }) => gjA.str`must have required property '${A}'`,
            params: ({
                params: {
                    missingProperty: A
                }
            }) => gjA._`{missingProperty: ${A}}`
        },
        Ku3 = {
            keyword: "required",
            type: "object",
            schemaType: "array",
            $data: !0,
            error: Wu3,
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
                            (0, Iu3.checkStrictMode)(J, $, J.opts.strictRequired)
                        }
                }

                function W() {
                    if (I || Y) A.block$data(gjA.nil, V);
                    else
                        for (let D of B)(0, hjA.checkReportMissingProp)(A, D)
                }

                function K() {
                    let D = Q.let("missing");
                    if (I || Y) {
                        let F = Q.let("valid", !0);
                        A.block$data(F, () => H(D, F)), A.ok(F)
                    } else Q.if((0, hjA.checkMissingProp)(A, B, D)), (0, hjA.reportMissingProp)(A, D), Q.else()
                }

                function V() {
                    Q.forOf("prop", G, (D) => {
                        A.setParams({
                            missingProperty: D
                        }), Q.if((0, hjA.noPropertyInData)(Q, Z, D, X.ownProperties), () => A.error())
                    })
                }

                function H(D, F) {
                    A.setParams({
                        missingProperty: D
                    }), Q.forOf(D, G, () => {
                        Q.assign(F, (0, hjA.propertyInData)(Q, Z, D, X.ownProperties)), Q.if((0, gjA.not)(F), () => {
                            A.error(), Q.break()
                        })
                    }, gjA.nil)
                }
            }
        };
    tnB.default = Ku3
});
