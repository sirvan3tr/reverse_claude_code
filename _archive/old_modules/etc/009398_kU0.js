function kU0(A, Q, B = 1000) {
    let G = () => SH(Date.now() - A),
        Z = wK1.useCallback((Y) => {
            if (!Q) return () => {};
            let J = setInterval(Y, B);
            return () => clearInterval(J)
        }, [Q, B]);
    return wK1.useSyncExternalStore(Z, G, G)
}
