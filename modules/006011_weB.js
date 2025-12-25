var weB = U((UeB) => {
    Object.defineProperty(UeB, "__esModule", {
        value: !0
    });
    var CW = m8(),
        yo3 = {
            message: ({
                schemaCode: A
            }) => CW.str`must match format "${A}"`,
            params: ({
                schemaCode: A
            }) => CW._`{format: ${A}}`
        },
        vo3 = {
            keyword: "format",
            type: ["number", "string"],
            schemaType: "string",
            $data: !0,
            error: yo3,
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
                        E = B.const("fDef", CW._`${F}[${J}]`),
                        z = B.let("fType"),
                        $ = B.let("format");
                    B.if(CW._`typeof ${E} == "object" && !(${E} instanceof RegExp)`, () => B.assign(z, CW._`${E}.type || "string"`).assign($, CW._`${E}.validate`), () => B.assign(z, CW._`"string"`).assign($, E)), A.fail$data((0, CW.or)(L(), N()));

                    function L() {
                        if (I.strictSchema === !1) return CW.nil;
                        return CW._`${J} && !${$}`
                    }

                    function N() {
                        let M = K.$async ? CW._`(${E}.async ? await ${$}(${G}) : ${$}(${G}))` : CW._`${$}(${G})`,
                            R = CW._`(typeof ${$} == "function" ? ${M} : ${$}.test(${G}))`;
                        return CW._`${$} && ${$} !== true && ${z} === ${Q} && !${R}`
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
                        let j = R instanceof RegExp ? (0, CW.regexpCode)(R) : I.code.formats ? CW._`${I.code.formats}${(0,CW.getProperty)(Y)}` : void 0,
                            P = B.scopeValue("formats", {
                                key: Y,
                                ref: R,
                                code: j
                            });
                        if (typeof R == "object" && !(R instanceof RegExp)) return [R.type || "string", R.validate, CW._`${P}.validate`];
                        return ["string", R, P]
                    }

                    function M() {
                        if (typeof F == "object" && !(F instanceof RegExp) && F.async) {
                            if (!K.$async) throw Error("async format in sync schema");
                            return CW._`await ${$}(${G})`
                        }
                        return typeof z == "function" ? CW._`${$}(${G})` : CW._`${$}.test(${G})`
                    }
                }
            }
        };
    UeB.default = vo3
});
