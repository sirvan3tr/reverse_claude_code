function CsQ(A) {
    if (!A || typeof A !== "object") return !1;
    let Q = A;
    if (!Q.Credentials || typeof Q.Credentials !== "object") return !1;
    let B = Q.Credentials;
    return typeof B.AccessKeyId === "string" && typeof B.SecretAccessKey === "string" && typeof B.SessionToken === "string" && B.AccessKeyId.length > 0 && B.SecretAccessKey.length > 0 && B.SessionToken.length > 0
}
