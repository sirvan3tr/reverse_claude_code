var ba5, kvA = (A) => {
        return A.type === "string" && (("enum" in A) || ("oneOf" in A))
    },
    ha5 = (A) => {
        return A.type === "string" && "format" in A && typeof A.format === "string"
    };
