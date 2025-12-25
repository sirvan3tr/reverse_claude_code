async function OJ0() {
    try {
        let A = aY();
        if (A.error) return;
        await SQ.post(`${D9().BASE_API_URL}/api/oauth/account/grove_notice_viewed`, {}, {
            headers: {
                ...A.headers,
                "User-Agent": ZW()
            }
        })
    } catch (A) {
        t(A)
    }
}
