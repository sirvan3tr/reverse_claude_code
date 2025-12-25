async function A12(A, Q) {
    try {
        let {
            accessToken: B,
            orgUUID: G
        } = await KP(), Z = `${D9().BASE_API_URL}/v1/session_ingress/session/${A}`, Y = {
            ..._V(B),
            "x-organization-uuid": G
        };
        return await tA2(A)(Q, Z, Y)
    } catch (B) {
        return k(`Failed to get OAuth credentials: ${B instanceof Error?B.message:String(B)}`), V3("error", "session_persist_fail_oauth_no_token"), !1
    }
}
