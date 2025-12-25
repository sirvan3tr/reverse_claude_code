function dt2(A) {
    return mt2.useMemo(() => {
        let Q = cyA(A);
        return {
            level: Q.level,
            tokens: Q.tokens
        }
    }, [A])
}
