function _g(A, Q, B) {
    let G = vi.useRef(0),
        Z = vi.useRef(void 0),
        Y = vi.useCallback(() => {
            if (Z.current) clearTimeout(Z.current), Z.current = void 0
        }, []);
    return vi.useEffect(() => {
        return () => {
            Y()
        }
    }, [Y]), vi.useCallback(() => {
        let J = Date.now();
        if (J - G.current <= cKB && Z.current !== void 0) Y(), A(!1), Q();
        else B?.(), A(!0), Y(), Z.current = setTimeout(() => {
            A(!1), Z.current = void 0
        }, cKB);
        G.current = J
    }, [A, Q, B, Y])
}
