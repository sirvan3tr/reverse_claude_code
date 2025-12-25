var CtB = U((ztB) => {
    Object.defineProperty(ztB, "__esModule", {
        value: !0
    });
    var J30 = ajA(),
        MF = m8(),
        mn3 = $7(),
        dn3 = o61(),
        pn3 = {
            message: ({
                params: {
                    i: A,
                    j: Q
                }
            }) => MF.str`must NOT have duplicate items (items ## ${Q} and ${A} are identical)`,
            params: ({
                params: {
                    i: A,
                    j: Q
                }
            }) => MF._`{i: ${A}, j: ${Q}}`
        },
        cn3 = {
            keyword: "uniqueItems",
            type: "array",
            schemaType: "boolean",
            $data: !0,
            error: pn3,
            code(A) {
                let {
                    gen: Q,
                    data: B,
                    $data: G,
                    schema: Z,
                    parentSchema: Y,
                    schemaCode: J,
                    it: X
                } = A;
                if (!G && !Z) return;
                let I = Q.let("valid"),
                    W = Y.items ? (0, J30.getSchemaTypes)(Y.items) : [];
                A.block$data(I, K, MF._`${J} === false`), A.ok(I);

                function K() {
                    let F = Q.let("i", MF._`${B}.length`),
                        E = Q.let("j");
                    A.setParams({
                        i: F,
                        j: E
                    }), Q.assign(I, !0), Q.if(MF._`${F} > 1`, () => (V() ? H : D)(F, E))
                }

                function V() {
                    return W.length > 0 && !W.some((F) => F === "object" || F === "array")
                }

                function H(F, E) {
                    let z = Q.name("item"),
                        $ = (0, J30.checkDataTypes)(W, z, X.opts.strictNumbers, J30.DataType.Wrong),
                        L = Q.const("indices", MF._`{}`);
                    Q.for(MF._`;${F}--;`, () => {
                        if (Q.let(z, MF._`${B}[${F}]`), Q.if($, MF._`continue`), W.length > 1) Q.if(MF._`typeof ${z} == "string"`, MF._`${z} += "_"`);
                        Q.if(MF._`typeof ${L}[${z}] == "number"`, () => {
                            Q.assign(E, MF._`${L}[${z}]`), A.error(), Q.assign(I, !1).break()
                        }).code(MF._`${L}[${z}] = ${F}`)
                    })
                }

                function D(F, E) {
                    let z = (0, mn3.useFunc)(Q, dn3.default),
                        $ = Q.name("outer");
                    Q.label($).for(MF._`;${F}--;`, () => Q.for(MF._`${E} = ${F}; ${E}--;`, () => Q.if(MF._`${z}(${B}[${F}], ${B}[${E}])`, () => {
                        A.error(), Q.assign(I, !1).break($)
                    })))
                }
            }
        };
    ztB.default = cn3
});
