async function Wo2(A, Q) {
    let {
        accessToken: B,
        orgUUID: G
    } = await KP(), Z = {
        ..._V(B),
        "x-organization-uuid": G
    }, Y = `${D9().BASE_API_URL}/api/oauth/organizations/${G}/admin_requests/me?request_type=${A}`;
    for (let X of Q) Y += `&statuses=${X}`;
    return (await SQ.get(Y, {
        headers: Z
    })).data
}
