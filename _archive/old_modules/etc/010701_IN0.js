async function IN0() {
    if (!zB()) return {};
    let A = d6();
    if (A && ec(A.expiresAt)) return null;
    let Q = aY();
    if (Q.error) throw Error(`Auth error: ${Q.error}`);
    let B = {
            "Content-Type": "application/json",
            "User-Agent": ZW(),
            ...Q.headers
        },
        G = `${D9().BASE_API_URL}/api/oauth/usage`;
    return (await SQ.get(G, {
        headers: B,
        timeout: 5000
    })).data
}
