async function KG1(A) {
    try {
        let Q = aY();
        if (Q.error) {
            k(`Failed to get auth headers: ${Q.error}`);
            return
        }
        await SQ.patch(`${D9().BASE_API_URL}/api/oauth/account/settings`, {
            grove_enabled: A
        }, {
            headers: {
                ...Q.headers,
                "User-Agent": ZW()
            }
        })
    } catch (Q) {
        t(Q)
    }
}
