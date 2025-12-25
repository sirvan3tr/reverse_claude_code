async function cU0() {
    if (q9()) return;
    if (process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC) return;
    let A = await SQ.get($17);
    if (A.status === 200) {
        let Q = A.data,
            B = Date.now();
        d0((G) => ({
            ...G,
            cachedChangelog: Q,
            changelogLastFetched: B
        }))
    }
}

