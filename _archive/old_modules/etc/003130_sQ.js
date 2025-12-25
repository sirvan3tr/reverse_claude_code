function sQ(A, Q, B = "foreground") {
    return (G) => {
        if (!A) return G;
        if (A.startsWith("rgb(") || A.startsWith("#") || A.startsWith("ansi256(") || A.startsWith("ansi:")) return bNA(G, A, B);
        return bNA(G, BT(Q)[A], B)
    }
}
