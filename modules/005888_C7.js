var C7 = U((blB) => {
    Object.defineProperty(blB, "__esModule", {
        value: !0
    });
    blB.checkStrictMode = blB.getErrorPath = blB.Type = blB.useFunc = blB.setEvaluated = blB.evaluatedPropsToName = blB.mergeEvaluated = blB.eachItem = blB.unescapeJsonPointer = blB.escapeJsonPointer = blB.escapeFragment = blB.unescapeFragment = blB.schemaRefOrVal = blB.schemaHasRulesButRef = blB.schemaHasRules = blB.checkUnknownRules = blB.alwaysValidSchema = blB.toHash = void 0;
    var nZ = P3(),
        _k3 = LjA();

    function jk3(A) {
        let Q = {};
        for (let B of A) Q[B] = !0;
        return Q
    }
    blB.toHash = jk3;

    function Tk3(A, Q) {
        if (typeof Q == "boolean") return Q;
        if (Object.keys(Q).length === 0) return !0;
        return SlB(A, Q), !xlB(Q, A.self.RULES.all)
    }
    blB.alwaysValidSchema = Tk3;

    function SlB(A, Q = A.schema) {
        let {
            opts: B,
            self: G
        } = A;
        if (!B.strictSchema) return;
        if (typeof Q === "boolean") return;
        let Z = G.RULES.keywords;
        for (let Y in Q)
            if (!Z[Y]) klB(A, `unknown keyword: "${Y}"`)
    }
    blB.checkUnknownRules = SlB;

    function xlB(A, Q) {
        if (typeof A == "boolean") return !A;
        for (let B in A)
            if (Q[B]) return !0;
        return !1
    }
    blB.schemaHasRules = xlB;

    function Pk3(A, Q) {
        if (typeof A == "boolean") return !A;
        for (let B in A)
            if (B !== "$ref" && Q.all[B]) return !0;
        return !1
    }
    blB.schemaHasRulesButRef = Pk3;

    function Sk3({
        topSchemaRef: A,
        schemaPath: Q
    }, B, G, Z) {
        if (!Z) {
            if (typeof B == "number" || typeof B == "boolean") return B;
            if (typeof B == "string") return nZ._`${B}`
        }
        return nZ._`${A}${Q}${(0,nZ.getProperty)(G)}`
    }
    blB.schemaRefOrVal = Sk3;

    function xk3(A) {
        return ylB(decodeURIComponent(A))
    }
    blB.unescapeFragment = xk3;

    function yk3(A) {
        return encodeURIComponent(m60(A))
    }
    blB.escapeFragment = yk3;

    function m60(A) {
        if (typeof A == "number") return `${A}`;
        return A.replace(/~/g, "~0").replace(/\//g, "~1")
    }
    blB.escapeJsonPointer = m60;

    function ylB(A) {
        return A.replace(/~1/g, "/").replace(/~0/g, "~")
    }
    blB.unescapeJsonPointer = ylB;

    function vk3(A, Q) {
        if (Array.isArray(A))
            for (let B of A) Q(B);
        else Q(A)
    }
    blB.eachItem = vk3;

    function TlB({
        mergeNames: A,
        mergeToName: Q,
        mergeValues: B,
        resultToName: G
    }) {
        return (Z, Y, J, X) => {
            let I = J === void 0 ? Y : J instanceof nZ.Name ? (Y instanceof nZ.Name ? A(Z, Y, J) : Q(Z, Y, J), J) : Y instanceof nZ.Name ? (Q(Z, J, Y), Y) : B(Y, J);
            return X === nZ.Name && !(I instanceof nZ.Name) ? G(Z, I) : I
        }
    }
    blB.mergeEvaluated = {
        props: TlB({
            mergeNames: (A, Q, B) => A.if(nZ._`${B} !== true && ${Q} !== undefined`, () => {
                A.if(nZ._`${Q} === true`, () => A.assign(B, !0), () => A.assign(B, nZ._`${B} || {}`).code(nZ._`Object.assign(${B}, ${Q})`))
            }),
            mergeToName: (A, Q, B) => A.if(nZ._`${B} !== true`, () => {
                if (Q === !0) A.assign(B, !0);
                else A.assign(B, nZ._`${B} || {}`), d60(A, B, Q)
            }),
            mergeValues: (A, Q) => A === !0 ? !0 : {
                ...A,
                ...Q
            },
            resultToName: vlB
        }),
        items: TlB({
            mergeNames: (A, Q, B) => A.if(nZ._`${B} !== true && ${Q} !== undefined`, () => A.assign(B, nZ._`${Q} === true ? true : ${B} > ${Q} ? ${B} : ${Q}`)),
            mergeToName: (A, Q, B) => A.if(nZ._`${B} !== true`, () => A.assign(B, Q === !0 ? !0 : nZ._`${B} > ${Q} ? ${B} : ${Q}`)),
            mergeValues: (A, Q) => A === !0 ? !0 : Math.max(A, Q),
            resultToName: (A, Q) => A.var("items", Q)
        })
    };

    function vlB(A, Q) {
        if (Q === !0) return A.var("props", !0);
        let B = A.var("props", nZ._`{}`);
        if (Q !== void 0) d60(A, B, Q);
        return B
    }
    blB.evaluatedPropsToName = vlB;

    function d60(A, Q, B) {
        Object.keys(B).forEach((G) => A.assign(nZ._`${Q}${(0,nZ.getProperty)(G)}`, !0))
    }
    blB.setEvaluated = d60;
    var PlB = {};

    function kk3(A, Q) {
        return A.scopeValue("func", {
            ref: Q,
            code: PlB[Q.code] || (PlB[Q.code] = new _k3._Code(Q.code))
        })
    }
    blB.useFunc = kk3;
    var u60;
    (function(A) {
        A[A.Num = 0] = "Num", A[A.Str = 1] = "Str"
    })(u60 || (blB.Type = u60 = {}));

    function bk3(A, Q, B) {
        if (A instanceof nZ.Name) {
            let G = Q === u60.Num;
            return B ? G ? nZ._`"[" + ${A} + "]"` : nZ._`"['" + ${A} + "']"` : G ? nZ._`"/" + ${A}` : nZ._`"/" + ${A}.replace(/~/g, "~0").replace(/\\//g, "~1")`
        }
        return B ? (0, nZ.getProperty)(A).toString() : "/" + m60(A)
    }
    blB.getErrorPath = bk3;

    function klB(A, Q, B = A.opts.strictSchema) {
        if (!B) return;
        if (Q = `strict mode: ${Q}`, B === !0) throw Error(Q);
        A.self.logger.warn(Q)
    }
    blB.checkStrictMode = klB
});
