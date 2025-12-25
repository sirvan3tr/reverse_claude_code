function yl2() {
    let [A, Q] = LQ(), B = Is.useRef(!1), G = Is.useCallback(async () => {
        return
    }, [Q]);
    return Is.useEffect(() => {
        G()
    }, [G]), s7(() => {
        G()
    }, hs5), Is.useMemo(() => {
        if (!A.gitDiff.stats) return null;
        return {
            stats: A.gitDiff.stats,
            perFileStats: A.gitDiff.perFileStats,
            hunks: A.gitDiff.hunks
        }
    }, [A.gitDiff.stats, A.gitDiff.perFileStats, A.gitDiff.hunks])
}
