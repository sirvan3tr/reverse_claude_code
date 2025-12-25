function SbB(A) {
    let Q = A.homeAccountId.split(".")[1];
    return [A.homeAccountId, A.environment, Q || A.tenantId || ""].join(Q10.KEY_SEPARATOR).toLowerCase()
}
