var WaB = U((IaB) => {
    Object.defineProperty(IaB, "__esModule", {
        value: !0
    });
    var mjA = P3(),
        Ru3 = C7(),
        _u3 = z61(),
        ju3 = {
            message: "must be equal to one of the allowed values",
            params: ({
                schemaCode: A
            }) => mjA._`{allowedValues: ${A}}`
        },
        Tu3 = {
            keyword: "enum",
            schemaType: "array",
            $data: !0,
            error: ju3,
            code(A) {
                let {
                    gen: Q,
                    data: B,
                    $data: G,
                    schema: Z,
                    schemaCode: Y,
                    it: J
                } = A;
                if (!G && Z.length === 0) throw Error("enum must have non-empty array");
                let X = Z.length >= J.opts.loopEnum,
                    I, W = () => I !== null && I !== void 0 ? I : I = (0, Ru3.useFunc)(Q, _u3.default),
                    K;
                if (X || G) K = Q.let("valid"), A.block$data(K, V);
                else {
                    if (!Array.isArray(Z)) throw Error("ajv implementation error");
                    let D = Q.const("vSchema", Y);
                    K = (0, mjA.or)(...Z.map((F, E) => H(D, E)))
                }
                A.pass(K);

                function V() {
                    Q.assign(K, !1), Q.forOf("v", Y, (D) => Q.if(mjA._`${W()}(${B}, ${D})`, () => Q.assign(K, !0).break()))
                }

                function H(D, F) {
                    let E = Z[F];
                    return typeof E === "object" && E !== null ? mjA._`${W()}(${B}, ${D}[${F}])` : mjA._`${B} === ${E}`
                }
            }
        };
    IaB.default = Tu3
});
