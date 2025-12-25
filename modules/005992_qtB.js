var qtB = U((wtB) => {
    Object.defineProperty(wtB, "__esModule", {
        value: !0
    });
    var ITA = m8(),
        sn3 = $7(),
        tn3 = o61(),
        en3 = {
            message: "must be equal to one of the allowed values",
            params: ({
                schemaCode: A
            }) => ITA._`{allowedValues: ${A}}`
        },
        Aa3 = {
            keyword: "enum",
            schemaType: "array",
            $data: !0,
            error: en3,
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
                    I, W = () => I !== null && I !== void 0 ? I : I = (0, sn3.useFunc)(Q, tn3.default),
                    K;
                if (X || G) K = Q.let("valid"), A.block$data(K, V);
                else {
                    if (!Array.isArray(Z)) throw Error("ajv implementation error");
                    let D = Q.const("vSchema", Y);
                    K = (0, ITA.or)(...Z.map((F, E) => H(D, E)))
                }
                A.pass(K);

                function V() {
                    Q.assign(K, !1), Q.forOf("v", Y, (D) => Q.if(ITA._`${W()}(${B}, ${D})`, () => Q.assign(K, !0).break()))
                }

                function H(D, F) {
                    let E = Z[F];
                    return typeof E === "object" && E !== null ? ITA._`${W()}(${B}, ${D}[${F}])` : ITA._`${B} === ${E}`
                }
            }
        };
    wtB.default = Aa3
});
