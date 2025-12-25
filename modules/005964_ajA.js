var ajA = U((yrB) => {
    Object.defineProperty(yrB, "__esModule", {
        value: !0
    });
    yrB.reportTypeError = yrB.checkDataTypes = yrB.checkDataType = yrB.coerceAndCheckDataType = yrB.getJSONTypes = yrB.getSchemaTypes = yrB.DataType = void 0;
    var Pc3 = d80(),
        Sc3 = p80(),
        xc3 = njA(),
        S8 = m8(),
        PrB = $7(),
        mIA;
    (function(A) {
        A[A.Correct = 0] = "Correct", A[A.Wrong = 1] = "Wrong"
    })(mIA || (yrB.DataType = mIA = {}));

    function yc3(A) {
        let Q = SrB(A.type);
        if (Q.includes("null")) {
            if (A.nullable === !1) throw Error("type: null contradicts nullable: false")
        } else {
            if (!Q.length && A.nullable !== void 0) throw Error('"nullable" cannot be used without "type"');
            if (A.nullable === !0) Q.push("null")
        }
        return Q
    }
    yrB.getSchemaTypes = yc3;

    function SrB(A) {
        let Q = Array.isArray(A) ? A : A ? [A] : [];
        if (Q.every(Pc3.isJSONType)) return Q;
        throw Error("type must be JSONType or JSONType[]: " + Q.join(","))
    }
    yrB.getJSONTypes = SrB;

    function vc3(A, Q) {
        let {
            gen: B,
            data: G,
            opts: Z
        } = A, Y = kc3(Q, Z.coerceTypes), J = Q.length > 0 && !(Y.length === 0 && Q.length === 1 && (0, Sc3.schemaHasRulesForType)(A, Q[0]));
        if (J) {
            let X = l80(Q, G, Z.strictNumbers, mIA.Wrong);
            B.if(X, () => {
                if (Y.length) bc3(A, Q, Y);
                else i80(A)
            })
        }
        return J
    }
    yrB.coerceAndCheckDataType = vc3;
    var xrB = new Set(["string", "number", "integer", "boolean", "null"]);

    function kc3(A, Q) {
        return Q ? A.filter((B) => xrB.has(B) || Q === "array" && B === "array") : []
    }

    function bc3(A, Q, B) {
        let {
            gen: G,
            data: Z,
            opts: Y
        } = A, J = G.let("dataType", S8._`typeof ${Z}`), X = G.let("coerced", S8._`undefined`);
        if (Y.coerceTypes === "array") G.if(S8._`${J} == 'object' && Array.isArray(${Z}) && ${Z}.length == 1`, () => G.assign(Z, S8._`${Z}[0]`).assign(J, S8._`typeof ${Z}`).if(l80(Q, Z, Y.strictNumbers), () => G.assign(X, Z)));
        G.if(S8._`${X} !== undefined`);
        for (let W of B)
            if (xrB.has(W) || W === "array" && Y.coerceTypes === "array") I(W);
        G.else(), i80(A), G.endIf(), G.if(S8._`${X} !== undefined`, () => {
            G.assign(Z, X), fc3(A, X)
        });

        function I(W) {
            switch (W) {
                case "string":
                    G.elseIf(S8._`${J} == "number" || ${J} == "boolean"`).assign(X, S8._`"" + ${Z}`).elseIf(S8._`${Z} === null`).assign(X, S8._`""`);
                    return;
                case "number":
                    G.elseIf(S8._`${J} == "boolean" || ${Z} === null
              || (${J} == "string" && ${Z} && ${Z} == +${Z})`).assign(X, S8._`+${Z}`);
                    return;
                case "integer":
                    G.elseIf(S8._`${J} === "boolean" || ${Z} === null
              || (${J} === "string" && ${Z} && ${Z} == +${Z} && !(${Z} % 1))`).assign(X, S8._`+${Z}`);
                    return;
                case "boolean":
                    G.elseIf(S8._`${Z} === "false" || ${Z} === 0 || ${Z} === null`).assign(X, !1).elseIf(S8._`${Z} === "true" || ${Z} === 1`).assign(X, !0);
                    return;
                case "null":
                    G.elseIf(S8._`${Z} === "" || ${Z} === 0 || ${Z} === false`), G.assign(X, null);
                    return;
                case "array":
                    G.elseIf(S8._`${J} === "string" || ${J} === "number"
              || ${J} === "boolean" || ${Z} === null`).assign(X, S8._`[${Z}]`)
            }
        }
    }

    function fc3({
        gen: A,
        parentData: Q,
        parentDataProperty: B
    }, G) {
        A.if(S8._`${Q} !== undefined`, () => A.assign(S8._`${Q}[${B}]`, G))
    }

    function c80(A, Q, B, G = mIA.Correct) {
        let Z = G === mIA.Correct ? S8.operators.EQ : S8.operators.NEQ,
            Y;
        switch (A) {
            case "null":
                return S8._`${Q} ${Z} null`;
            case "array":
                Y = S8._`Array.isArray(${Q})`;
                break;
            case "object":
                Y = S8._`${Q} && typeof ${Q} == "object" && !Array.isArray(${Q})`;
                break;
            case "integer":
                Y = J(S8._`!(${Q} % 1) && !isNaN(${Q})`);
                break;
            case "number":
                Y = J();
                break;
            default:
                return S8._`typeof ${Q} ${Z} ${A}`
        }
        return G === mIA.Correct ? Y : (0, S8.not)(Y);

        function J(X = S8.nil) {
            return (0, S8.and)(S8._`typeof ${Q} == "number"`, X, B ? S8._`isFinite(${Q})` : S8.nil)
        }
    }
    yrB.checkDataType = c80;

    function l80(A, Q, B, G) {
        if (A.length === 1) return c80(A[0], Q, B, G);
        let Z, Y = (0, PrB.toHash)(A);
        if (Y.array && Y.object) {
            let J = S8._`typeof ${Q} != "object"`;
            Z = Y.null ? J : S8._`!${Q} || ${J}`, delete Y.null, delete Y.array, delete Y.object
        } else Z = S8.nil;
        if (Y.number) delete Y.integer;
        for (let J in Y) Z = (0, S8.and)(Z, c80(J, Q, B, G));
        return Z
    }
    yrB.checkDataTypes = l80;
    var hc3 = {
        message: ({
            schema: A
        }) => `must be ${A}`,
        params: ({
            schema: A,
            schemaValue: Q
        }) => typeof A == "string" ? S8._`{type: ${A}}` : S8._`{type: ${Q}}`
    };

    function i80(A) {
        let Q = gc3(A);
        (0, xc3.reportError)(Q, hc3)
    }
    yrB.reportTypeError = i80;

    function gc3(A) {
        let {
            gen: Q,
            data: B,
            schema: G
        } = A, Z = (0, PrB.schemaRefOrVal)(A, G, "type");
        return {
            gen: Q,
            keyword: "type",
            data: B,
            schema: G.type,
            schemaCode: Z,
            schemaValue: Z,
            parentSchema: G,
            params: {},
            it: A
        }
    }
});
