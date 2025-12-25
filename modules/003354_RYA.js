function RYA(A, Q = 500, B) {
    let G = XF.useRef();
    Se8(() => {
        if (G.current) G.current.cancel()
    });
    let Z = XF.useMemo(() => {
        let Y = ml1.default(A, Q, B),
            J = (...X) => {
                return Y(...X)
            };
        return J.cancel = () => {
            Y.cancel()
        }, J.isPending = () => {
            return !!G.current
        }, J.flush = () => {
            return Y.flush()
        }, J
    }, [A, Q, B]);
    return XF.useEffect(() => {
        G.current = ml1.default(A, Q, B)
    }, [A, Q, B]), Z
}
