async function By() {
    let Q = b1().oauthAccount?.organizationUuid;
    if (Q) return Q;
    let B = d6()?.accessToken;
    if (B === void 0) return null;
    let Z = (await a5A(B))?.organization?.uuid;
    if (!Z) return null;
    return Z
}
