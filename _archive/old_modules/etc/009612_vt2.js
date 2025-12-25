function vt2(A, Q, B, G, Z, Y, J, X, I) {
    let [{
        queuedCommands: W
    }] = LQ();
    x1((K, V) => {
        if (!V.escape) return;
        if (G === "transcript") return;
        if (I) return;
        if (Z?.aborted) return;
        if (!Z) return;
        if (B) return;
        if ($DA() && J === "INSERT") return;
        if (W.length > 0) {
            if (Y) Y()
        }
        n("tengu_cancel", {}), A(() => []), Q()
    })
}
