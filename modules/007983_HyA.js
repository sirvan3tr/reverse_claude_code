var HyA = (A, Q) => {
    let B = jT2(Q),
        G = typeof Q === "object" && Q.definitions ? Object.entries(Q.definitions).reduce((I, [W, K]) => ({
            ...I,
            [W]: i4(K._def, {
                ...B,
                currentPath: [...B.basePath, B.definitionPath, W]
            }, !0) ?? {}
        }), {}) : void 0,
        Z = typeof Q === "string" ? Q : Q?.nameStrategy === "title" ? void 0 : Q?.name,
        Y = i4(A._def, Z === void 0 ? B : {
            ...B,
            currentPath: [...B.basePath, B.definitionPath, Z]
        }, !1) ?? {},
        J = typeof Q === "object" && Q.name !== void 0 && Q.nameStrategy === "title" ? Q.name : void 0;
    if (J !== void 0) Y.title = J;
    let X = Z === void 0 ? G ? {
        ...Y,
        [B.definitionPath]: G
    } : Y : {
        $ref: [...B.$refStrategy === "relative" ? [] : B.basePath, B.definitionPath, Z].join("/"),
        [B.definitionPath]: {
            ...G,
            [Z]: Y
        }
    };
    if (B.target === "jsonSchema7") X.$schema = "http://json-schema.org/draft-07/schema#";
    else if (B.target === "jsonSchema2019-09" || B.target === "openAi") X.$schema = "https://json-schema.org/draft/2019-09/schema#";
    if (B.target === "openAi" && (("anyOf" in X) || ("oneOf" in X) || ("allOf" in X) || ("type" in X) && Array.isArray(X.type))) console.warn("Warning: OpenAI may not support schemas with unions as roots! Try wrapping it in an object property.");
    return X
};
