async function BvB(A, Q) {
    var B;
    let {
        scopes: G
    } = A, Z = await A.getAccessToken(G, {
        enableCae: !0,
        claims: Q
    });
    if (!Z) return !1;
    return A.request.headers.set("Authorization", `${(B=Z.tokenType)!==null&&B!==void 0?B:"Bearer"} ${Z.token}`), !0
}

