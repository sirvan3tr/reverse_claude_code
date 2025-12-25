function I99(A) {
    let {
        addNotification: Q
    } = l8(), B = RV1.useRef(null);
    RV1.useEffect(() => {
        let G = MV1(A);
        if (G && G !== B.current) B.current = G, Q({
            key: "model-deprecation-warning",
            text: G,
            color: "warning",
            priority: "high"
        });
        if (!G) B.current = null
    }, [A, Q])
}
