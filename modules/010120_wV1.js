function wV1() {
    let {
        addNotification: A,
        removeNotification: Q
    } = l8(), [B, G] = hDA.useState(() => {
        let {
            errors: Y
        } = VS();
        return Y
    }), Z = hDA.useCallback(() => {
        let {
            errors: Y
        } = VS();
        G(Y)
    }, []);
    return iYA(Z), hDA.useEffect(() => {
        if (B.length > 0) {
            let Y = `Found ${B.length} invalid settings ${B.length===1?"file":"files"} · /doctor for details`;
            A({
                key: L29,
                text: Y,
                color: "warning",
                priority: "high",
                timeoutMs: 60000
            })
        } else Q(L29)
    }, [B, A, Q]), B
}
