function Ke2(A, Q) {
    return We2.useMemo(() => {
        if (A && Q && Q.length > 0) return jc([...A, ...Q], "name");
        return A || []
    }, [A, Q])
}
