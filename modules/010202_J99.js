function J99(A) {
    let {
        addNotification: Q
    } = l8(), B = hKA(), G = fY0(B, A), Z = hY0(B), Y = u4A.useRef(null), J = bP(), X = O6(), I = xk(), W = X === "team" || X === "enterprise", [K, V] = u4A.useState(!1);
    u4A.useEffect(() => {
        if (B.isUsingOverage && !K && (!J || !W || I)) Q({
            key: "limit-reached",
            text: Z,
            priority: "immediate"
        }), V(!0);
        else if (!B.isUsingOverage && K) V(!1)
    }, [B.isUsingOverage, Z, K, Q, J, I, W]), u4A.useEffect(() => {
        if (G && G !== Y.current) Y.current = G, Q({
            key: "rate-limit-warning",
            jsx: GbA.createElement(C, null, GbA.createElement(C, {
                color: "warning"
            }, G)),
            priority: "high"
        })
    }, [G, Q])
}
