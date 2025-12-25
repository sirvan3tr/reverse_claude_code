async function rlQ() {
    try {
        if (b1().claudeCodeFirstTokenDate !== void 0) return;
        let Q = aY();
        if (Q.error) {
            t(Error(`Failed to get auth headers: ${Q.error}`));
            return
        }
        let G = `${D9().BASE_API_URL}/api/organization/claude_code_first_token_date`,
            Y = (await SQ.get(G, {
                headers: {
                    ...Q.headers,
                    "User-Agent": ZW()
                }
            })).data?.first_token_date ?? null;
        if (Y !== null) {
            let J = new Date(Y).getTime();
            if (isNaN(J)) {
                t(Error(`Received invalid first_token_date from API: ${Y}`));
                return
            }
        }
        d0((J) => ({
            ...J,
            claudeCodeFirstTokenDate: Y
        }))
    } catch (A) {
        t(A instanceof Error ? A : Error(String(A)))
    }
}

