function YIA(A) {
    try {
        let Q = Dw(A);
        if (!ZIA(Q)) return "";
        return BdB(Q, "utf8")
    } catch (Q) {
        return t(Q instanceof Error ? Q : Error(String(Q))), ""
    }
}

