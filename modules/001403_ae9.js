async function ae9() {
    if (me0) return;
    me0 = !0;
    try {
        if (vx.localStorage) {
            let A = await vx.localStorage.getItem(qE.cacheKey);
            if (!qE.disableCache && A) {
                let Q = JSON.parse(A);
                if (Q && Array.isArray(Q)) Q.forEach((B) => {
                    let [G, Z] = B;
                    tf.set(G, {
                        ...Z,
                        staleAt: new Date(Z.staleAt)
                    })
                });
                ie0()
            }
        }
    } catch (A) {}
    if (!qE.disableIdleStreams) {
        let A = v3A.startIdleListener();
        if (A) v3A.stopIdleListener = A
    }
}

