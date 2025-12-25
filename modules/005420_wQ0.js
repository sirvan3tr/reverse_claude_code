function wQ0(...A) {
    let [Q, B, G] = A;
    if (typeof Q === "string") return {
        message: Q,
        code: "custom",
        input: B,
        inst: G
    };
    return {
        ...Q
    }
}

