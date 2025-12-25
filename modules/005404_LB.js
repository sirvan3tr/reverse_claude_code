function LB(A) {
    let Q = A;
    if (!Q) return {};
    if (typeof Q === "string") return {
        error: () => Q
    };
    if (Q?.message !== void 0) {
        if (Q?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
        Q.error = Q.message
    }
    if (delete Q.message, typeof Q.error === "string") return {
        ...Q,
        error: () => Q.error
    };
    return Q
}

