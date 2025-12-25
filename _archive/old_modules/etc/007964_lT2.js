function lT2(A, Q) {
    if (Q.target === "openApi3") return cT2(A, Q);
    let B = A.options instanceof Map ? Array.from(A.options.values()) : A.options;
    if (B.every((G) => (G._def.typeName in VyA) && (!G._def.checks || !G._def.checks.length))) {
        let G = B.reduce((Z, Y) => {
            let J = VyA[Y._def.typeName];
            return J && !Z.includes(J) ? [...Z, J] : Z
        }, []);
        return {
            type: G.length > 1 ? G : G[0]
        }
    } else if (B.every((G) => G._def.typeName === "ZodLiteral" && !G.description)) {
        let G = B.reduce((Z, Y) => {
            let J = typeof Y._def.value;
            switch (J) {
                case "string":
                case "number":
                case "boolean":
                    return [...Z, J];
                case "bigint":
                    return [...Z, "integer"];
                case "object":
                    if (Y._def.value === null) return [...Z, "null"];
                case "symbol":
                case "undefined":
                case "function":
                default:
                    return Z
            }
        }, []);
        if (G.length === B.length) {
            let Z = G.filter((Y, J, X) => X.indexOf(Y) === J);
            return {
                type: Z.length > 1 ? Z : Z[0],
                enum: B.reduce((Y, J) => {
                    return Y.includes(J._def.value) ? Y : [...Y, J._def.value]
                }, [])
            }
        }
    } else if (B.every((G) => G._def.typeName === "ZodEnum")) return {
        type: "string",
        enum: B.reduce((G, Z) => [...G, ...Z._def.values.filter((Y) => !G.includes(Y))], [])
    };
    return cT2(A, Q)
}
