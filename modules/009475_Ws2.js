async function Ws2(A = "claude_code_guest_pass") {
    let {
        accessToken: Q,
        orgUUID: B
    } = await KP(), G = {
        ..._V(Q),
        "x-organization-uuid": B
    }, Z = `${D9().BASE_API_URL}/api/oauth/organizations/${B}/referral/redemptions`;
    return (await SQ.get(Z, {
        headers: G,
        params: {
            campaign: A
        }
    })).data
}

