function Tt2() {
    let [A, Q] = fkA.useState(() => {
        let Y = eq();
        if (!pU() || zB()) return "valid";
        if (Y) return "loading";
        return "missing"
    }), [B, G] = fkA.useState(null), Z = fkA.useCallback(async () => {
        if (!pU() || zB()) {
            Q("valid");
            return
        }
        let Y = eq();
        if (!Y) {
            Q("missing");
            return
        }
        try {
            let X = await St2(Y, !1) ? "valid" : "invalid";
            Q(X);
            return
        } catch (J) {
            G(J), Q("error");
            return
        }
    }, []);
    return {
        status: A,
        reverify: Z,
        error: B
    }
}
