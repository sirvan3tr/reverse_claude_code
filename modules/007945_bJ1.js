function bJ1(A, Q) {
    if (Q.target === "openAi") console.warn("Warning: OpenAI may not support records in schemas! Try an array of key-value pairs instead.");
    if (Q.target === "openApi3" && A.keyType?._def.typeName === IB.ZodEnum) return {
        type: "object",
        required: A.keyType._def.values,
        properties: A.keyType._def.values.reduce((G, Z) => ({
            ...G,
            [Z]: i4(A.valueType._def, {
                ...Q,
                currentPath: [...Q.currentPath, "properties", Z]
            }) ?? {}
        }), {}),
        additionalProperties: Q.rejectedAdditionalProperties
    };
    let B = {
        type: "object",
        additionalProperties: i4(A.valueType._def, {
            ...Q,
            currentPath: [...Q.currentPath, "additionalProperties"]
        }) ?? Q.allowedAdditionalProperties
    };
    if (Q.target === "openApi3") return B;
    if (A.keyType?._def.typeName === IB.ZodString && A.keyType._def.checks?.length) {
        let {
            type: G,
            ...Z
        } = vJ1(A.keyType._def, Q);
        return {
            ...B,
            propertyNames: Z
        }
    } else if (A.keyType?._def.typeName === IB.ZodEnum) return {
        ...B,
        propertyNames: {
            enum: A.keyType._def.values
        }
    };
    else if (A.keyType?._def.typeName === IB.ZodBranded && A.keyType._def.type._def.typeName === IB.ZodString && A.keyType._def.type._def.checks?.length) {
        let {
            type: G,
            ...Z
        } = xJ1(A.keyType._def, Q);
        return {
            ...B,
            propertyNames: Z
        }
    }
    return B
}
