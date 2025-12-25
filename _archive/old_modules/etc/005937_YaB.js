var YaB = U((ZaB) => {
    Object.defineProperty(ZaB, "__esModule", {
        value: !0
    });
    var D80 = RjA(),
        OF = P3(),
        zu3 = C7(),
        Cu3 = z61(),
        $u3 = {
            message: ({
                params: {
                    i: A,
                    j: Q
                }
            }) => OF.str`must NOT have duplicate items (items ## ${Q} and ${A} are identical)`,
            params: ({
                params: {
                    i: A,
                    j: Q
                }
            }) => OF._`{i: ${A}, j: ${Q}}`
        },
        Uu3 = {
            keyword: "uniqueItems",
            type: "array",
            schemaType: "boolean",
            $data: !0,
            error: $u3,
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
                    W = Y.items ? (0, D80.getSchemaTypes)(Y.items) : [];
                A.block$data(I, K, OF._`${J} === false`), A.ok(I);

                function K() {
                    let F = Q.let("i", OF._`${B}.length`),
                        E = Q.let("j");
                    A.setParams({
                        i: F,
                        j: E
                    }), Q.assign(I, !0), Q.if(OF._`${F} > 1`, () => (V() ? H : D)(F, E))
                }

                function V() {
                    return W.length > 0 && !W.some((F) => F === "object" || F === "array")
                }

                function H(F, E) {
                    let z = Q.name("item"),
                        $ = (0, D80.checkDataTypes)(W, z, X.opts.strictNumbers, D80.DataType.Wrong),
                        L = Q.const("indices", OF._`{}`);
                    Q.for(OF._`;${F}--;`, () => {
                        if (Q.let(z, OF._`${B}[${F}]`), Q.if($, OF._`continue`), W.length > 1) Q.if(OF._`typeof ${z} == "string"`, OF._`${z} += "_"`);
                        Q.if(OF._`typeof ${L}[${z}] == "number"`, () => {
                            Q.assign(E, OF._`${L}[${z}]`), A.error(), Q.assign(I, !1).break()
                        }).code(OF._`${L}[${z}] = ${F}`)
                    })
                }

                function D(F, E) {
                    let z = (0, zu3.useFunc)(Q, Cu3.default),
                        $ = Q.name("outer");
                    Q.label($).for(OF._`;${F}--;`, () => Q.for(OF._`${E} = ${F}; ${E}--;`, () => Q.if(OF._`${z}(${B}[${F}], ${B}[${E}])`, () => {
                        A.error(), Q.assign(I, !1).break($)
                    })))
                }
            }
        };
    ZaB.default = Uu3
});
