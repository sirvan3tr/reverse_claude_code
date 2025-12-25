var RjA = U((GiB) => {
    Object.defineProperty(GiB, "__esModule", {
        value: !0
    });
    GiB.reportTypeError = GiB.checkDataTypes = GiB.checkDataType = GiB.coerceAndCheckDataType = GiB.getJSONTypes = GiB.getSchemaTypes = GiB.DataType = void 0;
    var Tb3 = c60(),
        Pb3 = l60(),
        Sb3 = MjA(),
        P8 = P3(),
        AiB = C7(),
        SIA;
    (function(A) {
        A[A.Correct = 0] = "Correct", A[A.Wrong = 1] = "Wrong"
    })(SIA || (GiB.DataType = SIA = {}));

    function xb3(A) {
        let Q = QiB(A.type);
        if (Q.includes("null")) {
            if (A.nullable === !1) throw Error("type: null contradicts nullable: false")
        } else {
            if (!Q.length && A.nullable !== void 0) throw Error('"nullable" cannot be used without "type"');
            if (A.nullable === !0) Q.push("null")
        }
        return Q
    }
    GiB.getSchemaTypes = xb3;

    function QiB(A) {
        let Q = Array.isArray(A) ? A : A ? [A] : [];
        if (Q.every(Tb3.isJSONType)) return Q;
        throw Error("type must be JSONType or JSONType[]: " + Q.join(","))
    }
    GiB.getJSONTypes = QiB;

    function yb3(A, Q) {
        let {
            gen: B,
            data: G,
            opts: Z
        } = A, Y = vb3(Q, Z.coerceTypes), J = Q.length > 0 && !(Y.length === 0 && Q.length === 1 && (0, Pb3.schemaHasRulesForType)(A, Q[0]));
        if (J) {
            let X = n60(Q, G, Z.strictNumbers, SIA.Wrong);
            B.if(X, () => {
                if (Y.length) kb3(A, Q, Y);
                else a60(A)
            })
        }
        return J
    }
    GiB.coerceAndCheckDataType = yb3;
    var BiB = new Set(["string", "number", "integer", "boolean", "null"]);

    function vb3(A, Q) {
        return Q ? A.filter((B) => BiB.has(B) || Q === "array" && B === "array") : []
    }

    function kb3(A, Q, B) {
        let {
            gen: G,
            data: Z,
            opts: Y
        } = A, J = G.let("dataType", P8._`typeof ${Z}`), X = G.let("coerced", P8._`undefined`);
        if (Y.coerceTypes === "array") G.if(P8._`${J} == 'object' && Array.isArray(${Z}) && ${Z}.length == 1`, () => G.assign(Z, P8._`${Z}[0]`).assign(J, P8._`typeof ${Z}`).if(n60(Q, Z, Y.strictNumbers), () => G.assign(X, Z)));
        G.if(P8._`${X} !== undefined`);
        for (let W of B)
            if (BiB.has(W) || W === "array" && Y.coerceTypes === "array") I(W);
        G.else(), a60(A), G.endIf(), G.if(P8._`${X} !== undefined`, () => {
            G.assign(Z, X), bb3(A, X)
        });

        function I(W) {
            switch (W) {
                case "string":
                    G.elseIf(P8._`${J} == "number" || ${J} == "boolean"`).assign(X, P8._`"" + ${Z}`).elseIf(P8._`${Z} === null`).assign(X, P8._`""`);
                    return;
                case "number":
                    G.elseIf(P8._`${J} == "boolean" || ${Z} === null
              || (${J} == "string" && ${Z} && ${Z} == +${Z})`).assign(X, P8._`+${Z}`);
                    return;
                case "integer":
                    G.elseIf(P8._`${J} === "boolean" || ${Z} === null
              || (${J} === "string" && ${Z} && ${Z} == +${Z} && !(${Z} % 1))`).assign(X, P8._`+${Z}`);
                    return;
                case "boolean":
                    G.elseIf(P8._`${Z} === "false" || ${Z} === 0 || ${Z} === null`).assign(X, !1).elseIf(P8._`${Z} === "true" || ${Z} === 1`).assign(X, !0);
                    return;
                case "null":
                    G.elseIf(P8._`${Z} === "" || ${Z} === 0 || ${Z} === false`), G.assign(X, null);
                    return;
                case "array":
                    G.elseIf(P8._`${J} === "string" || ${J} === "number"
              || ${J} === "boolean" || ${Z} === null`).assign(X, P8._`[${Z}]`)
            }
        }
    }

    function bb3({
        gen: A,
        parentData: Q,
        parentDataProperty: B
    }, G) {
        A.if(P8._`${Q} !== undefined`, () => A.assign(P8._`${Q}[${B}]`, G))
    }

    function i60(A, Q, B, G = SIA.Correct) {
        let Z = G === SIA.Correct ? P8.operators.EQ : P8.operators.NEQ,
            Y;
        switch (A) {
            case "null":
                return P8._`${Q} ${Z} null`;
            case "array":
                Y = P8._`Array.isArray(${Q})`;
                break;
            case "object":
                Y = P8._`${Q} && typeof ${Q} == "object" && !Array.isArray(${Q})`;
                break;
            case "integer":
                Y = J(P8._`!(${Q} % 1) && !isNaN(${Q})`);
                break;
            case "number":
                Y = J();
                break;
            default:
                return P8._`typeof ${Q} ${Z} ${A}`
        }
        return G === SIA.Correct ? Y : (0, P8.not)(Y);

        function J(X = P8.nil) {
            return (0, P8.and)(P8._`typeof ${Q} == "number"`, X, B ? P8._`isFinite(${Q})` : P8.nil)
        }
    }
    GiB.checkDataType = i60;

    function n60(A, Q, B, G) {
        if (A.length === 1) return i60(A[0], Q, B, G);
        let Z, Y = (0, AiB.toHash)(A);
        if (Y.array && Y.object) {
            let J = P8._`typeof ${Q} != "object"`;
            Z = Y.null ? J : P8._`!${Q} || ${J}`, delete Y.null, delete Y.array, delete Y.object
        } else Z = P8.nil;
        if (Y.number) delete Y.integer;
        for (let J in Y) Z = (0, P8.and)(Z, i60(J, Q, B, G));
        return Z
    }
    GiB.checkDataTypes = n60;
    var fb3 = {
        message: ({
            schema: A
        }) => `must be ${A}`,
        params: ({
            schema: A,
            schemaValue: Q
        }) => typeof A == "string" ? P8._`{type: ${A}}` : P8._`{type: ${Q}}`
    };

    function a60(A) {
        let Q = hb3(A);
        (0, Sb3.reportError)(Q, fb3)
    }
    GiB.reportTypeError = a60;

    function hb3(A) {
        let {
            gen: Q,
            data: B,
            schema: G
        } = A, Z = (0, AiB.schemaRefOrVal)(A, G, "type");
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
