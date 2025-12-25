var wR = U((mrB) => {
    Object.defineProperty(mrB, "__esModule", {
        value: !0
    });
    mrB.validateUnion = mrB.validateArray = mrB.usePattern = mrB.callValidateCode = mrB.schemaProperties = mrB.allSchemaProperties = mrB.noPropertyInData = mrB.propertyInData = mrB.isOwnProperty = mrB.hasPropFunc = mrB.reportMissingProp = mrB.checkMissingProp = mrB.checkReportMissingProp = void 0;
    var YJ = m8(),
        n80 = $7(),
        Ma = eu(),
        ac3 = $7();

    function oc3(A, Q) {
        let {
            gen: B,
            data: G,
            it: Z
        } = A;
        B.if(o80(B, G, Q, Z.opts.ownProperties), () => {
            A.setParams({
                missingProperty: YJ._`${Q}`
            }, !0), A.error()
        })
    }
    mrB.checkReportMissingProp = oc3;

    function rc3({
        gen: A,
        data: Q,
        it: {
            opts: B
        }
    }, G, Z) {
        return (0, YJ.or)(...G.map((Y) => (0, YJ.and)(o80(A, Q, Y, B.ownProperties), YJ._`${Z} = ${Y}`)))
    }
    mrB.checkMissingProp = rc3;

    function sc3(A, Q) {
        A.setParams({
            missingProperty: Q
        }, !0), A.error()
    }
    mrB.reportMissingProp = sc3;

    function grB(A) {
        return A.scopeValue("func", {
            ref: Object.prototype.hasOwnProperty,
            code: YJ._`Object.prototype.hasOwnProperty`
        })
    }
    mrB.hasPropFunc = grB;

    function a80(A, Q, B) {
        return YJ._`${grB(A)}.call(${Q}, ${B})`
    }
    mrB.isOwnProperty = a80;

    function tc3(A, Q, B, G) {
        let Z = YJ._`${Q}${(0,YJ.getProperty)(B)} !== undefined`;
        return G ? YJ._`${Z} && ${a80(A,Q,B)}` : Z
    }
    mrB.propertyInData = tc3;

    function o80(A, Q, B, G) {
        let Z = YJ._`${Q}${(0,YJ.getProperty)(B)} === undefined`;
        return G ? (0, YJ.or)(Z, (0, YJ.not)(a80(A, Q, B))) : Z
    }
    mrB.noPropertyInData = o80;

    function urB(A) {
        return A ? Object.keys(A).filter((Q) => Q !== "__proto__") : []
    }
    mrB.allSchemaProperties = urB;

    function ec3(A, Q) {
        return urB(Q).filter((B) => !(0, n80.alwaysValidSchema)(A, Q[B]))
    }
    mrB.schemaProperties = ec3;

    function Al3({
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
        let K = W ? YJ._`${A}, ${Q}, ${G}${Z}` : Q,
            V = [
                [Ma.default.instancePath, (0, YJ.strConcat)(Ma.default.instancePath, Y)],
                [Ma.default.parentData, J.parentData],
                [Ma.default.parentDataProperty, J.parentDataProperty],
                [Ma.default.rootData, Ma.default.rootData]
            ];
        if (J.opts.dynamicRef) V.push([Ma.default.dynamicAnchors, Ma.default.dynamicAnchors]);
        let H = YJ._`${K}, ${B.object(...V)}`;
        return I !== YJ.nil ? YJ._`${X}.call(${I}, ${H})` : YJ._`${X}(${H})`
    }
    mrB.callValidateCode = Al3;
    var Ql3 = YJ._`new RegExp`;

    function Bl3({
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
            code: YJ._`${Z.code==="new RegExp"?Ql3:(0,ac3.useFunc)(A,Z)}(${B}, ${G})`
        })
    }
    mrB.usePattern = Bl3;

    function Gl3(A) {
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
            let I = Q.const("len", YJ._`${B}.length`);
            Q.forRange("i", 0, I, (W) => {
                A.subschema({
                    keyword: G,
                    dataProp: W,
                    dataPropType: n80.Type.Num
                }, Y), Q.if((0, YJ.not)(Y), X)
            })
        }
    }
    mrB.validateArray = Gl3;

    function Zl3(A) {
        let {
            gen: Q,
            schema: B,
            keyword: G,
            it: Z
        } = A;
        if (!Array.isArray(B)) throw Error("ajv implementation error");
        if (B.some((I) => (0, n80.alwaysValidSchema)(Z, I)) && !Z.opts.unevaluated) return;
        let J = Q.let("valid", !1),
            X = Q.name("_valid");
        Q.block(() => B.forEach((I, W) => {
            let K = A.subschema({
                keyword: G,
                schemaProp: W,
                compositeRule: !0
            }, X);
            if (Q.assign(J, YJ._`${J} || ${X}`), !A.mergeValidEvaluated(K, X)) Q.if((0, YJ.not)(J))
        })), A.result(J, () => A.reset(), () => A.error(!0))
    }
    mrB.validateUnion = Zl3
});
