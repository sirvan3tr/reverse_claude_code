var LoB = U((NoB) => {
    Object.defineProperty(NoB, "__esModule", {
        value: !0
    });
    var bIA = P3(),
        q80 = woB(),
        qoB = Y61(),
        qd3 = SjA(),
        Nd3 = C7(),
        Ld3 = {
            message: ({
                params: {
                    discrError: A,
                    tagName: Q
                }
            }) => A === q80.DiscrError.Tag ? `tag "${Q}" must be string` : `value of tag "${Q}" must be in oneOf`,
            params: ({
                params: {
                    discrError: A,
                    tag: Q,
                    tagName: B
                }
            }) => bIA._`{error: ${A}, tag: ${B}, tagValue: ${Q}}`
        },
        Od3 = {
            keyword: "discriminator",
            type: "object",
            schemaType: "object",
            error: Ld3,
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
                    W = Q.const("tag", bIA._`${B}${(0,bIA.getProperty)(X)}`);
                Q.if(bIA._`typeof ${W} == "string"`, () => K(), () => A.error(!1, {
                    discrError: q80.DiscrError.Tag,
                    tag: W,
                    tagName: X
                })), A.ok(I);

                function K() {
                    let D = H();
                    Q.if(!1);
                    for (let F in D) Q.elseIf(bIA._`${W} === ${F}`), Q.assign(I, V(D[F]));
                    Q.else(), A.error(!1, {
                        discrError: q80.DiscrError.Mapping,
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
                    return A.mergeEvaluated(E, bIA.Name), F
                }

                function H() {
                    var D;
                    let F = {},
                        E = $(Z),
                        z = !0;
                    for (let M = 0; M < J.length; M++) {
                        let R = J[M];
                        if ((R === null || R === void 0 ? void 0 : R.$ref) && !(0, Nd3.schemaHasRulesButRef)(R, Y.self.RULES)) {
                            let P = R.$ref;
                            if (R = qoB.resolveRef.call(Y.self, Y.schemaEnv.root, Y.baseId, P), R instanceof qoB.SchemaEnv) R = R.schema;
                            if (R === void 0) throw new qd3.default(Y.opts.uriResolver, Y.baseId, P)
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
    NoB.default = Od3
});
