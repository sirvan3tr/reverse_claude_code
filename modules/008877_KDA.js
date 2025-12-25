function KDA(A) {
    return dp2.useMemo(() => {
        let Q = A?.find((B) => B.name === "ide");
        if (!Q) return null;
        return Q.type === "connected" ? "connected" : "disconnected"
    }, [A])
}
