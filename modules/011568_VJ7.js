function VJ7(A, Q) {
    if (!A.length) return Q;
    let B = "",
        G = 0,
        Z = !1;
    for (let Y = 0; Y < A.length; Y++) {
        let J = A[Y],
            X = A[Y - 1],
            I = A[Y + 1];
        if (typeof J === "string") {
            let V = /[|&;]/.test(J) ? `"${J}"` : KJ7(J) ? t6([J]) : J,
                H = V.endsWith("$"),
                D = I && typeof I === "object" && "op" in I && I.op === "(",
                F = B.endsWith("(") || X === "$" || typeof X === "object" && X && "op" in X && X.op === ")";
            if (B.endsWith("<(")) B += " " + V;
            else B = hs(B, V, F);
            continue
        }
        if (typeof J !== "object" || !J || !("op" in J)) continue;
        let W = J.op;
        if (W === "glob" && "pattern" in J) {
            B = hs(B, J.pattern);
            continue
        }
        if (W === ">&" && typeof X === "string" && /^\d+$/.test(X) && typeof I === "string" && /^\d+$/.test(I)) {
            let K = B.lastIndexOf(X);
            B = B.slice(0, K) + X + W + I, Y++;
            continue
        }
        if (W === "<" && sV(I, "<")) {
            let K = A[Y + 2];
            if (K && typeof K === "string") {
                B = hs(B, K), Y += 2;
                continue
            }
        }
        if (W === "<<<") {
            B = hs(B, W);
            continue
        }
        if (W === "(") {
            if (fW9(X, A, Y) || G > 0) {
                if (G++, B.endsWith(" ")) B = B.slice(0, -1);
                B += "("
            } else if (B.endsWith("$"))
                if (fW9(X, A, Y)) G++, B += "(";
                else B = hs(B, "(");
            else {
                let V = B.endsWith("<(") || B.endsWith("(");
                B = hs(B, "(", V)
            }
            continue
        }
        if (W === ")") {
            if (Z) {
                Z = !1, B += ")";
                continue
            }
            if (G > 0) G--;
            B += ")";
            continue
        }
        if (W === "<(") {
            Z = !0, B = hs(B, W);
            continue
        }
        if (["&&", "||", "|", ";", ">", ">>", "<"].includes(W)) B = hs(B, W)
    }
    return B.trim() || Q
}
