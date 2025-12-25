function $c1(A, Q, B = {}) {
    let {
        position: G = "end",
        space: Z = !1,
        preferTruncationOnSpace: Y = !1
    } = B, {
        truncationCharacter: J = "…"
    } = B;
    if (typeof A !== "string") throw TypeError(`Expected \`input\` to be a string, got ${typeof A}`);
    if (typeof Q !== "number") throw TypeError(`Expected \`columns\` to be a number, got ${typeof Q}`);
    if (Q < 1) return "";
    if (Q === 1) return J;
    let X = qY(A);
    if (X <= Q) return A;
    if (G === "start") {
        if (Y) {
            let I = DtA(A, X - Q + 1, !0);
            return J + Gv(A, I, X).trim()
        }
        if (Z === !0) J += " ";
        return J + Gv(A, X - Q + qY(J), X)
    }
    if (G === "middle") {
        if (Z === !0) J = ` ${J} `;
        let I = Math.floor(Q / 2);
        if (Y) {
            let W = DtA(A, I),
                K = DtA(A, X - (Q - I) + 1, !0);
            return Gv(A, 0, W) + J + Gv(A, K, X).trim()
        }
        return Gv(A, 0, I) + J + Gv(A, X - (Q - I) + qY(J), X)
    }
    if (G === "end") {
        if (Y) {
            let I = DtA(A, Q - 1);
            return Gv(A, 0, I) + J
        }
        if (Z === !0) J = ` ${J}`;
        return Gv(A, 0, Q - qY(J)) + J
    }
    throw Error(`Expected \`options.position\` to be either \`start\`, \`middle\` or \`end\`, got ${G}`)
}
