var $R = U((ViB) => {
    Object.defineProperty(ViB, "__esModule", {
        value: !0
    });
    ViB.validateUnion = ViB.validateArray = ViB.usePattern = ViB.callValidateCode = ViB.schemaProperties = ViB.allSchemaProperties = ViB.noPropertyInData = ViB.propertyInData = ViB.isOwnProperty = ViB.hasPropFunc = ViB.reportMissingProp = ViB.checkMissingProp = ViB.checkReportMissingProp = void 0;
    var ZJ = P3(),
        o60 = C7(),
        $a = au(),
        nb3 = C7();

    function ab3(A, Q) {
        let {
            gen: B,
            data: G,
            it: Z
        } = A;
        B.if(s60(B, G, Q, Z.opts.ownProperties), () => {
            A.setParams({
                missingProperty: ZJ._`${Q}`
            }, !0), A.error()
        })
    }
    ViB.checkReportMissingProp = ab3;

    function ob3({
        gen: A,
        data: Q,
        it: {
            opts: B
        }
    }, G, Z) {
        return (0, ZJ.or)(...G.map((Y) => (0, ZJ.and)(s60(A, Q, Y, B.ownProperties), ZJ._`${Z} = ${Y}`)))
    }
    ViB.checkMissingProp = ob3;

    function rb3(A, Q) {
        A.setParams({
            missingProperty: Q
        }, !0), A.error()
    }
    ViB.reportMissingProp = rb3;

    function WiB(A) {
        return A.scopeValue("func", {
            ref: Object.prototype.hasOwnProperty,
            code: ZJ._`Object.prototype.hasOwnProperty`
        })
    }
    ViB.hasPropFunc = WiB;

    function r60(A, Q, B) {
        return ZJ._`${WiB(A)}.call(${Q}, ${B})`
    }
    ViB.isOwnProperty = r60;

    function sb3(A, Q, B, G) {
        let Z = ZJ._`${Q}${(0,ZJ.getProperty)(B)} !== undefined`;
        return G ? ZJ._`${Z} && ${r60(A,Q,B)}` : Z
    }
    ViB.propertyInData = sb3;

    function s60(A, Q, B, G) {
        let Z = ZJ._`${Q}${(0,ZJ.getProperty)(B)} === undefined`;
        return G ? (0, ZJ.or)(Z, (0, ZJ.not)(r60(A, Q, B))) : Z
    }
    ViB.noPropertyInData = s60;

    function KiB(A) {
        return A ? Object.keys(A).filter((Q) => Q !== "__proto__") : []
    }
    ViB.allSchemaProperties = KiB;

    function tb3(A, Q) {
        return KiB(Q).filter((B) => !(0, o60.alwaysValidSchema)(A, Q[B]))
    }
    ViB.schemaProperties = tb3;

    function eb3({
        schemaCode: A,
        data: Q,
        it: {
            gen: B,
            topSchemaRef: G,
            schemaPath: Z,
            errorPath: Y
        },
        it: J
    }, X, I, W) {
        let K = W ? ZJ._`${A}, ${Q}, ${G}${Z}` : Q,
            V = [
                [$a.default.instancePath, (0, ZJ.strConcat)($a.default.instancePath, Y)],
                [$a.default.parentData, J.parentData],
                [$a.default.parentDataProperty, J.parentDataProperty],
                [$a.default.rootData, $a.default.rootData]
            ];
        if (J.opts.dynamicRef) V.push([$a.default.dynamicAnchors, $a.default.dynamicAnchors]);
        let H = ZJ._`${K}, ${B.object(...V)}`;
        return I !== ZJ.nil ? ZJ._`${X}.call(${I}, ${H})` : ZJ._`${X}(${H})`
    }
    ViB.callValidateCode = eb3;
    var Af3 = ZJ._`new RegExp`;

    function Qf3({
        gen: A,
        it: {
            opts: Q
        }
    }, B) {
        let G = Q.unicodeRegExp ? "u" : "",
            {
                regExp: Z
            } = Q.code,
            Y = Z(B, G);
        return A.scopeValue("pattern", {
            key: Y.toString(),
            ref: Y,
            code: ZJ._`${Z.code==="new RegExp"?Af3:(0,nb3.useFunc)(A,Z)}(${B}, ${G})`
        })
    }
    ViB.usePattern = Qf3;

    function Bf3(A) {
        let {
            gen: Q,
            data: B,
            keyword: G,
            it: Z
        } = A, Y = Q.name("valid");
        if (Z.allErrors) {
            let X = Q.let("valid", !0);
            return J(() => Q.assign(X, !1)), X
        }
        return Q.var(Y, !0), J(() => Q.break()), Y;

        function J(X) {
            let I = Q.const("len", ZJ._`${B}.length`);
            Q.forRange("i", 0, I, (W) => {
                A.subschema({
                    keyword: G,
                    dataProp: W,
                    dataPropType: o60.Type.Num
                }, Y), Q.if((0, ZJ.not)(Y), X)
            })
        }
    }
    ViB.validateArray = Bf3;

    function Gf3(A) {
        let {
            gen: Q,
            schema: B,
            keyword: G,
            it: Z
        } = A;
        if (!Array.isArray(B)) throw Error("ajv implementation error");
        if (B.some((I) => (0, o60.alwaysValidSchema)(Z, I)) && !Z.opts.unevaluated) return;
        let J = Q.let("valid", !1),
            X = Q.name("_valid");
        Q.block(() => B.forEach((I, W) => {
            let K = A.subschema({
                keyword: G,
                schemaProp: W,
                compositeRule: !0
            }, X);
            if (Q.assign(J, ZJ._`${J} || ${X}`), !A.mergeValidEvaluated(K, X)) Q.if((0, ZJ.not)(J))
        })), A.result(J, () => A.reset(), () => A.error(!0))
    }
    ViB.validateUnion = Gf3
});
