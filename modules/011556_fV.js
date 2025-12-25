function fV(A) {
    let Q = KE0(A);
    for (let G = 0; G < Q.length; G++) {
        let Z = Q[G];
        if (Z === void 0) continue;
        if (Z === ">&" || Z === ">" || Z === ">>") {
            let Y = Q[G - 1]?.trim(),
                J = Q[G + 1]?.trim(),
                X = Q[G + 2]?.trim();
            if (J === void 0) continue;
            let I = !1,
                W = !1;
            if (Z === ">&" && KfA.has(J)) I = !0;
            else if (Z === ">" && J === "&" && X !== void 0 && KfA.has(X)) I = !0, W = !0;
            else if (Z === ">" && J.startsWith("&") && J.length > 1 && KfA.has(J.slice(1))) I = !0;
            else if ((Z === ">" || Z === ">>") && ZJ7(J)) I = !0;
            if (I) {
                if (Y && KfA.has(Y.charAt(Y.length - 1))) Q[G - 1] = Y.slice(0, -1).trim();
                if (Q[G] = void 0, Q[G + 1] = void 0, W) Q[G + 2] = void 0
            }
        }
    }
    let B = Q.filter((G) => G !== void 0 && G !== "");
    return YJ7(B)
}

