async function tS5() {
    try {
        let A = await WQ("gh", ["auth", "status", "--active", "--json", "hosts"], {
            useCwd: !1,
            timeout: 5000
        });
        if (A.code !== 0 || !A.stdout.trim()) return null;
        let B = JSON.parse(A.stdout)?.hosts;
        if (!B || typeof B !== "object") return null;
        for (let [G, Z] of Object.entries(B)) {
            if (!Array.isArray(Z) || Z.length === 0) continue;
            let Y = Z[0];
            if (Y?.login) return {
                username: Y.login,
                hostname: G
            }
        }
        return null
    } catch (A) {
        return null
    }
}
