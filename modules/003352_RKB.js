function RKB(A) {
    let Q = XF.useRef(() => {
        throw Error("Cannot call an event handler while rendering.")
    });
    return MKB(() => {
        Q.current = A
    }, [A]), XF.useCallback((...B) => {
        var G;
        return (G = Q.current) == null ? void 0 : G.call(Q, ...B)
    }, [Q])
}

