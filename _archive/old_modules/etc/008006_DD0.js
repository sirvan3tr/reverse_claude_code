function DD0(A) {
    try {
        let Q = JSON.parse(A),
            B = Hm.strict().safeParse(Q);
        if (B.success) return {
            isValid: !0
        };
        return {
            isValid: !1,
            error: `Settings validation failed:
` + HD0(B.error, "settings").map((Y) => `- ${Y.path}: ${Y.message}`).join(`
`),
            fullSchema: VD0()
        }
    } catch (Q) {
        return {
            isValid: !1,
            error: `Invalid JSON: ${Q instanceof Error?Q.message:"Unknown parsing error"}`,
            fullSchema: VD0()
        }
    }
}
