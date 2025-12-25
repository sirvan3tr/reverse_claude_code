async function oKA() {
    try {
        let A = aY();
        if (A.error) return k(`Failed to get auth headers: ${A.error}`), null;
        return (await SQ.get(`${D9().BASE_API_URL}/api/oauth/account/settings`, {
            headers: {
                ...A.headers,
                "User-Agent": ZW()
            }
        })).data
    } catch (A) {
        return t(A), null
    }
}
