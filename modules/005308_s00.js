function s00(A, Q) {
    try {
        let B = Dw(A);
        if (!ZIA(B)) return {
            content: "",
            newOffset: Q
        };
        let Z = ZP3(B).size;
        if (Z <= Q) return {
            content: "",
            newOffset: Q
        };
        return {
            content: BdB(B, "utf8").slice(Q),
            newOffset: Z
        }
    } catch (B) {
        return t(B instanceof Error ? B : Error(String(B))), {
            content: "",
            newOffset: Q
        }
    }
}

