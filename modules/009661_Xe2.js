function Xe2({
    isLoading: A,
    queuedCommandsLength: Q,
    lastQueryCompletionTime: B,
    getAppState: G,
    setAppState: Z,
    executeQueuedInput: Y
}) {
    let J = sK1.useRef(!1);
    sK1.useEffect(() => {
        if (A) return;
        if (Q === 0) return;
        if (J.current) return;
        J.current = !0, Ye2({
            getAppState: G,
            setAppState: Z,
            executeInput: Y
        }).finally(() => {
            J.current = !1
        })
    }, [A, Q, B, G, Z, Y])
}
