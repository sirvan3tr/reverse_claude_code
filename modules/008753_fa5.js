function fa5(A) {
    if (kvA(A)) {
        let [Q, ...B] = YW1(A);
        if (!Q) return m.never();
        return m.enum([Q, ...B])
    }
    if (A.type === "string") {
        let Q = m.string();
        if (A.minLength !== void 0) Q = Q.min(A.minLength, {
            message: `Must be at least ${A.minLength} character${A.minLength===1?"":"s"}`
        });
        if (A.maxLength !== void 0) Q = Q.max(A.maxLength, {
            message: `Must be at most ${A.maxLength} character${A.maxLength===1?"":"s"}`
        });
        switch (A.format) {
            case "email":
                Q = Q.email({
                    message: "Please enter a valid email address"
                });
                break;
            case "uri":
                Q = Q.url({
                    message: "Please enter a valid URI"
                });
                break;
            case "date":
                Q = Q.date("Please enter a valid date (YYYY-MM-DD)");
                break;
            case "date-time":
                Q = Q.datetime({
                    offset: !0,
                    message: "Please enter a valid date-time (YYYY-MM-DDTHH:MM:SSZ)"
                });
                break;
            default:
                break
        }
        return Q
    }
    if (A.type === "number" || A.type === "integer") {
        let Q = m.coerce.number();
        if (A.type === "integer") Q = Q.int();
        if (A.minimum !== void 0) Q = Q.min(A.minimum, {
            message: `Must be at least ${A.minimum}`
        });
        if (A.maximum !== void 0) Q = Q.max(A.maximum, {
            message: `Must be at most ${A.maximum}`
        });
        return Q
    }
    if (A.type === "boolean") return m.coerce.boolean();
    throw Error(`Unsupported schema: ${JSON.stringify(A)}`)
}

