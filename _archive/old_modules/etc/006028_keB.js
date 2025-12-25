var keB = U((veB) => {
    Object.defineProperty(veB, "__esModule", {
        value: !0
    });
    var iIA = m8(),
        F30 = xeB(),
        yeB = m61(),
        io3 = ejA(),
        no3 = $7(),
        ao3 = {
            message: ({
                params: {
                    discrError: A,
                    tagName: Q
                }
            }) => A === F30.DiscrError.Tag ? `tag "${Q}" must be string` : `value of tag "${Q}" must be in oneOf`,
            params: ({
                params: {
                    discrError: A,
                    tag: Q,
                    tagName: B
                }
            }) => iIA._`{error: ${A}, tag: ${B}, tagValue: ${Q}}`
        },
        oo3 = {
            keyword: "discriminator",
            type: "object",
            schemaType: "object",
            error: ao3,
            code(A) {
                let {
                    gen: Q,
                    data: B,
                    schema: G,
                    parentSchema: Z,
                    it: Y
                } = A, {
                    oneOf: J
                } = Z;
                if (!Y.opts.discriminator) throw Error("discriminator: requires discriminator option");
                let X = G.propertyName;
                if (typeof X != "string") throw Error("discriminator: requires propertyName");
                if (G.mapping) throw Error("discriminator: mapping is not supported");
                if (!J) throw Error("discriminator: requires oneOf keyword");
                let I = Q.let("valid", !1),
                    W = Q.const("tag", iIA._`${B}${(0,iIA.getProperty)(X)}`);
                Q.if(iIA._`typeof ${W} == "string"`, () => K(), () => A.error(!1, {
                    discrError: F30.DiscrError.Tag,
                    tag: W,
                    tagName: X
                })), A.ok(I);

                function K() {
                    let D = H();
                    Q.if(!1);
                    for (let F in D) Q.elseIf(iIA._`${W} === ${F}`), Q.assign(I, V(D[F]));
                    Q.else(), A.error(!1, {
                        discrError: F30.DiscrError.Mapping,
                        tag: W,
                        tagName: X
                    }), Q.endIf()
                }

                function V(D) {
                    let F = Q.name("valid"),
                        E = A.subschema({
                            keyword: "oneOf",
                            schemaProp: D
                        }, F);
                    return A.mergeEvaluated(E, iIA.Name), F
                }

                function H() {
                    var D;
                    let F = {},
                        E = $(Z),
                        z = !0;
                    for (let M = 0; M < J.length; M++) {
                        let R = J[M];
                        if ((R === null || R === void 0 ? void 0 : R.$ref) && !(0, no3.schemaHasRulesButRef)(R, Y.self.RULES)) {
                            let P = R.$ref;
                            if (R = yeB.resolveRef.call(Y.self, Y.schemaEnv.root, Y.baseId, P), R instanceof yeB.SchemaEnv) R = R.schema;
                            if (R === void 0) throw new io3.default(Y.opts.uriResolver, Y.baseId, P)
                        }
                        let j = (D = R === null || R === void 0 ? void 0 : R.properties) === null || D === void 0 ? void 0 : D[X];
                        if (typeof j != "object") throw Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${X}"`);
                        z = z && (E || $(R)), L(j, M)
                    }
                    if (!z) throw Error(`discriminator: "${X}" must be required`);
                    return F;

                    function $({
                        required: M
                    }) {
                        return Array.isArray(M) && M.includes(X)
                    }

                    function L(M, R) {
                        if (M.const) N(M.const, R);
                        else if (M.enum)
                            for (let j of M.enum) N(j, R);
                        else throw Error(`discriminator: "properties/${X}" must have "const" or "enum"`)
                    }

                    function N(M, R) {
                        if (typeof M != "string" || M in F) throw Error(`discriminator: "${X}" values must be unique strings`);
                        F[M] = R
                    }
                }
            }
        };
    veB.default = oo3
});
