function rp2() {
    let [A, Q] = VDA.useState(0), B = VDA.useRef(null);
    if (VDA.useEffect(() => {
            if (!_B.isSandboxingEnabled()) return;
            let G = _B.getSandboxViolationStore(),
                Z = G.getTotalCount(),
                Y = G.subscribe(() => {
                    let J = G.getTotalCount(),
                        X = J - Z;
                    if (X > 0) {
                        if (Q(X), Z = J, B.current) clearTimeout(B.current);
                        B.current = setTimeout(() => {
                            Q(0)
                        }, 5000)
                    }
                });
            return () => {
                if (Y(), B.current) clearTimeout(B.current)
            }
        }, []), !_B.isSandboxingEnabled() || A === 0) return null;
    return nvA.createElement(T, {
        paddingX: 0,
        paddingY: 0
    }, nvA.createElement(C, {
        color: "inactive"
    }, "⧈ Sandbox blocked ", A, " ", A === 1 ? "operation" : "operations", " · ctrl+o for details · /sandbox to disable"))
}
