function F89(A) {
    let {
        command: Q
    } = A;
    if (!sI(Q, (Z) => `$${Z}`).success) return {
        behavior: "passthrough",
        message: "Command cannot be parsed, requires further permission checks"
    };
    if (qd(Q).behavior !== "passthrough") return {
        behavior: "passthrough",
        message: "Command is not read-only, requires further permission checks"
    };
    if (sV1(Q)) return {
        behavior: "ask",
        message: "Command contains Windows UNC path that could be vulnerable to WebDAV attacks"
    };
    if (fV(Q).every((Z) => {
            if (qd(Z).behavior !== "passthrough") return !1;
            return M97(Z)
        })) return {
        behavior: "allow",
        updatedInput: A
    };
    return {
        behavior: "passthrough",
        message: "Command is not read-only, requires further permission checks"
    }
}
