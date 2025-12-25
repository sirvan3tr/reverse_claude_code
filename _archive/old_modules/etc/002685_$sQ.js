async function $sQ() {
    try {
        k("Clearing AWS credential provider cache"), await EsQ.fromIni({
            ignoreCache: !0
        })(), k("AWS credential provider cache refreshed")
    } catch (A) {
        k("Failed to clear AWS credential cache (this is expected if no credentials are configured)")
    }
}
