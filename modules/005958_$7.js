var $7 = U((HrB) => {
    Object.defineProperty(HrB, "__esModule", {
        value: !0
    });
    HrB.checkStrictMode = HrB.getErrorPath = HrB.Type = HrB.useFunc = HrB.setEvaluated = HrB.evaluatedPropsToName = HrB.mergeEvaluated = HrB.eachItem = HrB.unescapeJsonPointer = HrB.escapeJsonPointer = HrB.escapeFragment = HrB.unescapeFragment = HrB.schemaRefOrVal = HrB.schemaHasRulesButRef = HrB.schemaHasRules = HrB.checkUnknownRules = HrB.alwaysValidSchema = HrB.toHash = void 0;
    var aZ = m8(),
        jp3 = ljA();

    function Tp3(A) {
        let Q = {};
        for (let B of A) Q[B] = !0;
        return Q
    }
    HrB.toHash = Tp3;

    function Pp3(A, Q) {
        if (typeof Q == "boolean") return Q;
        if (Object.keys(Q).length === 0) return !0;
        return XrB(A, Q), !IrB(Q, A.self.RULES.all)
    }
    HrB.alwaysValidSchema = Pp3;

    function XrB(A, Q = A.schema) {
        let {
            opts: B,
            self: G
        } = A;
        if (!B.strictSchema) return;
        if (typeof Q === "boolean") return;
        let Z = G.RULES.keywords;
        for (let Y in Q)
            if (!Z[Y]) VrB(A, `unknown keyword: "${Y}"`)
    }
    HrB.checkUnknownRules = XrB;

    function IrB(A, Q) {
        if (typeof A == "boolean") return !A;
        for (let B in A)
            if (Q[B]) return !0;
        return !1
    }
    HrB.schemaHasRules = IrB;

    function Sp3(A, Q) {
        if (typeof A == "boolean") return !A;
        for (let B in A)
            if (B !== "$ref" && Q.all[B]) return !0;
        return !1
    }
    HrB.schemaHasRulesButRef = Sp3;

    function xp3({
        topSchemaRef: A,
        schemaPath: Q
    }, B, G, Z) {
        if (!Z) {
            if (typeof B == "number" || typeof B == "boolean") return B;
            if (typeof B == "string") return aZ._`${B}`
        }
        return aZ._`${A}${Q}${(0,aZ.getProperty)(G)}`
    }
    HrB.schemaRefOrVal = xp3;

    function yp3(A) {
        return WrB(decodeURIComponent(A))
    }
    HrB.unescapeFragment = yp3;

    function vp3(A) {
        return encodeURIComponent(g80(A))
    }
    HrB.escapeFragment = vp3;

    function g80(A) {
        if (typeof A == "number") return `${A}`;
        return A.replace(/~/g, "~0").replace(/\//g, "~1")
    }
    HrB.escapeJsonPointer = g80;

    function WrB(A) {
        return A.replace(/~1/g, "/").replace(/~0/g, "~")
    }
    HrB.unescapeJsonPointer = WrB;

    function kp3(A, Q) {
        if (Array.isArray(A))
            for (let B of A) Q(B);
        else Q(A)
    }
    HrB.eachItem = kp3;

    function YrB({
        mergeNames: A,
        mergeToName: Q,
        mergeValues: B,
        resultToName: G
    }) {
        return (Z, Y, J, X) => {
            let I = J === void 0 ? Y : J instanceof aZ.Name ? (Y instanceof aZ.Name ? A(Z, Y, J) : Q(Z, Y, J), J) : Y instanceof aZ.Name ? (Q(Z, J, Y), Y) : B(Y, J);
            return X === aZ.Name && !(I instanceof aZ.Name) ? G(Z, I) : I
        }
    }
    HrB.mergeEvaluated = {
        props: YrB({
            mergeNames: (A, Q, B) => A.if(aZ._`${B} !== true && ${Q} !== undefined`, () => {
                A.if(aZ._`${Q} === true`, () => A.assign(B, !0), () => A.assign(B, aZ._`${B} || {}`).code(aZ._`Object.assign(${B}, ${Q})`))
            }),
            mergeToName: (A, Q, B) => A.if(aZ._`${B} !== true`, () => {
                if (Q === !0) A.assign(B, !0);
                else A.assign(B, aZ._`${B} || {}`), u80(A, B, Q)
            }),
            mergeValues: (A, Q) => A === !0 ? !0 : {
                ...A,
                ...Q
            },
            resultToName: KrB
        }),
        items: YrB({
            mergeNames: (A, Q, B) => A.if(aZ._`${B} !== true && ${Q} !== undefined`, () => A.assign(B, aZ._`${Q} === true ? true : ${B} > ${Q} ? ${B} : ${Q}`)),
            mergeToName: (A, Q, B) => A.if(aZ._`${B} !== true`, () => A.assign(B, Q === !0 ? !0 : aZ._`${B} > ${Q} ? ${B} : ${Q}`)),
            mergeValues: (A, Q) => A === !0 ? !0 : Math.max(A, Q),
            resultToName: (A, Q) => A.var("items", Q)
        })
    };

    function KrB(A, Q) {
        if (Q === !0) return A.var("props", !0);
        let B = A.var("props", aZ._`{}`);
        if (Q !== void 0) u80(A, B, Q);
        return B
    }
    HrB.evaluatedPropsToName = KrB;

    function u80(A, Q, B) {
        Object.keys(B).forEach((G) => A.assign(aZ._`${Q}${(0,aZ.getProperty)(G)}`, !0))
    }
    HrB.setEvaluated = u80;
    var JrB = {};

    function bp3(A, Q) {
        return A.scopeValue("func", {
            ref: Q,
            code: JrB[Q.code] || (JrB[Q.code] = new jp3._Code(Q.code))
        })
    }
    HrB.useFunc = bp3;
    var h80;
    (function(A) {
        A[A.Num = 0] = "Num", A[A.Str = 1] = "Str"
    })(h80 || (HrB.Type = h80 = {}));

    function fp3(A, Q, B) {
        if (A instanceof aZ.Name) {
            let G = Q === h80.Num;
            return B ? G ? aZ._`"[" + ${A} + "]"` : aZ._`"['" + ${A} + "']"` : G ? aZ._`"/" + ${A}` : aZ._`"/" + ${A}.replace(/~/g, "~0").replace(/\\//g, "~1")`
        }
        return B ? (0, aZ.getProperty)(A).toString() : "/" + g80(A)
    }
    HrB.getErrorPath = fp3;

    function VrB(A, Q, B = A.opts.strictSchema) {
        if (!B) return;
        if (Q = `strict mode: ${Q}`, B === !0) throw Error(Q);
        A.self.logger.warn(Q)
    }
    HrB.checkStrictMode = VrB
});
