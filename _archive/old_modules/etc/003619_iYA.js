function iYA(A) {
    let Q = LA1.useCallback((B) => {
        XT();
        let G = zQ();
        A(B, G)
    }, [A]);
    LA1.useEffect(() => TC.subscribe(Q), [Q])
}
