function Xs() {
    let [{
        mainLoopModel: A,
        mainLoopModelForSession: Q
    }] = LQ();
    return Ml2.useMemo(() => {
        return $K(Q ?? A ?? LrA())
    }, [Q, A])
}
