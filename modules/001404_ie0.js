function ie0() {
    let A = Array.from(tf.entries()).map((B) => {
            let [G, Z] = B;
            return {
                key: G,
                staleAt: Z.staleAt.getTime()
            }
        }).sort((B, G) => B.staleAt - G.staleAt),
        Q = Math.min(Math.max(0, tf.size - qE.maxEntries), tf.size);
    for (let B = 0; B < Q; B++) tf.delete(A[B].key)
}

