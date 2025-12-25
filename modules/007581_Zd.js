function Zd() {
    if (x4() !== "firstParty") return !1;
    if (!$IQ()) return !1;
    try {
        let {
            key: Q
        } = nE({
            skipRetrievingKeyFromApiKeyHelper: !0
        });
        if (Q) return !0
    } catch {}
    let A = d6();
    if (!A?.accessToken) return !1;
    if (!A.scopes?.includes(t3A)) return !1;
    if (A.subscriptionType !== "enterprise") return !1;
    return !0
}

