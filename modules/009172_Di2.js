function Di2(A, Q, B) {
    return Hi2.useMemo(() => {
        let G = rs5(A, B);
        if (!G) return null;
        let Z = Q.find((Y) => Y.name === G.name);
        if (!Z) return null;
        return {
            tool: Z,
            toolUse: G
        }
    }, [A, B, Q])
}
