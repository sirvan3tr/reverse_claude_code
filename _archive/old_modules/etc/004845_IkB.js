function IkB(A, Q, B, G, Z, Y, J, X, I, W, K, V) {
    V?.verbose("setCachedAccount called");
    let D = A.getAccountKeys().find((L) => {
            return L.startsWith(B)
        }),
        F = null;
    if (D) F = A.getAccount(D, Z);
    let E = F || MK.createAccount({
            homeAccountId: B,
            idTokenClaims: Y,
            clientInfo: J,
            environment: X,
            cloudGraphHostName: W?.cloud_graph_host_name,
            msGraphHost: W?.msgraph_host,
            nativeAccountId: K
        }, Q, G),
        z = E.tenantProfiles || [],
        $ = I || E.realm;
    if ($ && !z.find((L) => {
            return L.tenantId === $
        })) {
        let L = eMA(B, E.localAccountId, $, Y);
        z.push(L)
    }
    return E.tenantProfiles = z, E
}
