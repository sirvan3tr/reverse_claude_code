async function ce0(A) {
    let {
        instance: Q,
        timeout: B,
        skipCache: G,
        allowStale: Z,
        backgroundSync: Y
    } = A;
    if (!Y) qE.backgroundSync = !1;
    return ne9({
        instance: Q,
        allowStale: Z,
        timeout: B,
        skipCache: G
    })
}

