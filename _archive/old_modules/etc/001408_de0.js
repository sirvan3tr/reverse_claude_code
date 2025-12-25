async function de0() {
    try {
        if (!vx.localStorage) return;
        await vx.localStorage.setItem(qE.cacheKey, JSON.stringify(Array.from(tf.entries())))
    } catch (A) {}
}
