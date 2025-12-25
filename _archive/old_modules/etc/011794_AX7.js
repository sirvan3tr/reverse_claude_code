function AX7(A) {
    let Q = {
        name: A.name,
        type: A.type
    };
    if (A.type === "connected") return {
        ...Q,
        capabilities: A.capabilities
    };
    return Q
}
