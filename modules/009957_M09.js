function M09(A, Q, B) {
    let G = Cs(),
        Z = B?.locale ?? G.locale ?? tw0,
        Y = B?.firstWeekContainsDate ?? B?.locale?.options?.firstWeekContainsDate ?? G.firstWeekContainsDate ?? G.locale?.options?.firstWeekContainsDate ?? 1,
        J = B?.weekStartsOn ?? B?.locale?.options?.weekStartsOn ?? G.weekStartsOn ?? G.locale?.options?.weekStartsOn ?? 0,
        X = vI(A, B?.in);
    if (!B19(X)) throw RangeError("Invalid time value");
    let I = Q.match(bQ7).map((K) => {
        let V = K[0];
        if (V === "p" || V === "P") {
            let H = U09[V];
            return H(K, Z.formatLong)
        }
        return K
    }).join("").match(kQ7).map((K) => {
        if (K === "''") return {
            isToken: !1,
            value: "'"
        };
        let V = K[0];
        if (V === "'") return {
            isToken: !1,
            value: uQ7(K)
        };
        if (Gq0[V]) return {
            isToken: !0,
            value: K
        };
        if (V.match(gQ7)) throw RangeError("Format string contains an unescaped latin alphabet character `" + V + "`");
        return {
            isToken: !1,
            value: K
        }
    });
    if (Z.localize.preprocessor) I = Z.localize.preprocessor(X, I);
    let W = {
        firstWeekContainsDate: Y,
        weekStartsOn: J,
        locale: Z
    };
    return I.map((K) => {
        if (!K.isToken) return K.value;
        let V = K.value;
        if (!B?.useAdditionalWeekYearTokens && N09(V) || !B?.useAdditionalDayOfYearTokens && q09(V)) L09(V, Q, String(A));
        let H = Gq0[V[0]];
        return H(X, V, Z.localize, W)
    }).join("")
}

