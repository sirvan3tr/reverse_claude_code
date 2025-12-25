async function ZcA() {
    let Q = b1().oauthAccount?.accountUuid,
        B = eq();
    if (!Q || !B) return;
    let G = `${D9().BASE_API_URL}/api/claude_cli_profile`;
    try {
        return (await SQ.get(G, {
            headers: {
                "x-api-key": B,
                "anthropic-beta": vc
            },
            params: {
                account_uuid: Q
            }
        })).data
    } catch (Z) {
        t(Z)
    }
}
