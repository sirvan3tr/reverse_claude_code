async function Io2(A) {
    let {
        accessToken: Q,
        orgUUID: B
    } = await KP(), G = {
        ..._V(Q),
        "x-organization-uuid": B
    }, Z = `${D9().BASE_API_URL}/api/oauth/organizations/${B}/admin_requests`;
    return (await SQ.post(Z, A, {
        headers: G
    })).data
}
