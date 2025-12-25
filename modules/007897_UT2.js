async function UT2() {
    let A = d6();
    if (!A?.accessToken) return;
    let Q = `${D9().BASE_API_URL}/api/oauth/claude_cli/client_data`;
    try {
        $T2 = (await SQ.get(Q, {
            headers: {
                Authorization: `Bearer ${A.accessToken}`,
                "Content-Type": "application/json"
            }
        })).data.client_data
    } catch (B) {
        t(B)
    }
}

