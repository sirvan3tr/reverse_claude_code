async function I47({
    setMessages: A,
    readFileState: Q,
    getAppState: B,
    setAppState: G
}) {
    if (await YN0("clear", {
            getAppState: B,
            setAppState: G
        }), !oE()) await $I();
    if (A(() => []), lK.cache.clear?.(), kV.cache.clear?.(), DF0.cache.clear?.(), xV.cache.clear?.(), kL(nQ()), Q.clear(), G) G((Y) => ({
        ...Y,
        fileHistory: {
            snapshots: [],
            trackedFiles: new Set
        },
        mcp: {
            clients: [],
            tools: [],
            commands: [],
            resources: {}
        }
    }));
    qT0(), await MR();
    let Z = await KL("clear");
    if (Z.length > 0) A(() => Z)
}
