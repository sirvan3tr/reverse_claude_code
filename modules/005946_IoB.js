var IoB = U((XoB) => {
    Object.defineProperty(XoB, "__esModule", {
        value: !0
    });
    var zW = P3(),
        Id3 = {
            message: ({
                schemaCode: A
            }) => zW.str`must match format "${A}"`,
            params: ({
                schemaCode: A
            }) => zW._`{format: ${A}}`
        },
        Wd3 = {
            keyword: "format",
            type: ["number", "string"],
            schemaType: "string",
            $data: !0,
            error: Id3,
            code(A, Q) {
                let {
                    gen: B,
                    data: G,
                    $data: Z,
                    schema: Y,
                    schemaCode: J,
                    it: X
                } = A, {
                    opts: I,
                    errSchemaPath: W,
                    schemaEnv: K,
                    self: V
                } = X;
                if (!I.validateFormats) return;
                if (Z) H();
                else D();

                function H() {
                    let F = B.scopeValue("formats", {
                            ref: V.formats,
                            code: I.code.formats
                        }),
                        E = B.const("fDef", zW._`${F}[${J}]`),
                        z = B.let("fType"),
                        $ = B.let("format");
                    B.if(zW._`typeof ${E} == "object" && !(${E} instanceof RegExp)`, () => B.assign(z, zW._`${E}.type || "string"`).assign($, zW._`${E}.validate`), () => B.assign(z, zW._`"string"`).assign($, E)), A.fail$data((0, zW.or)(L(), N()));

                    function L() {
                        if (I.strictSchema === !1) return zW.nil;
                        return zW._`${J} && !${$}`
                    }

                    function N() {
                        let M = K.$async ? zW._`(${E}.async ? await ${$}(${G}) : ${$}(${G}))` : zW._`${$}(${G})`,
                            R = zW._`(typeof ${$} == "function" ? ${M} : ${$}.test(${G}))`;
                        return zW._`${$} && ${$} !== true && ${z} === ${Q} && !${R}`
                    }
                }

                function D() {
                    let F = V.formats[Y];
                    if (!F) {
                        L();
                        return
                    }
                    if (F === !0) return;
                    let [E, z, $] = N(F);
                    if (E === Q) A.pass(M());

                    function L() {
                        if (I.strictSchema === !1) {
                            V.logger.warn(R());
                            return
                        }
                        throw Error(R());

                        function R() {
                            return `unknown format "${Y}" ignored in schema at path "${W}"`
                        }
                    }

                    function N(R) {
                        let j = R instanceof RegExp ? (0, zW.regexpCode)(R) : I.code.formats ? zW._`${I.code.formats}${(0,zW.getProperty)(Y)}` : void 0,
                            P = B.scopeValue("formats", {
                                key: Y,
                                ref: R,
                                code: j
                            });
                        if (typeof R == "object" && !(R instanceof RegExp)) return [R.type || "string", R.validate, zW._`${P}.validate`];
                        return ["string", R, P]
                    }

                    function M() {
                        if (typeof F == "object" && !(F instanceof RegExp) && F.async) {
                            if (!K.$async) throw Error("async format in sync schema");
                            return zW._`await ${$}(${G})`
                        }
                        return typeof z == "function" ? zW._`${$}(${G})` : zW._`${$}.test(${G})`
                    }
                }
            }
        };
    XoB.default = Wd3
});
