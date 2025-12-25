function w97(A) {
    let Q = sI(A, (I) => `$${I}`);
    if (!Q.success) return !1;
    let B = Q.tokens.map((I) => {
        if (typeof I !== "string") {
            if (I = I, I.op === "glob") return I.pattern
        }
        return I
    });
    if (B.some((I) => typeof I !== "string")) return !1;
    let Z = B;
    if (Z.length === 0) return !1;
    let Y, J = 0;
    for (let [I] of Object.entries(H89)) {
        let W = I.split(" ");
        if (Z.length >= W.length) {
            let K = !0;
            for (let V = 0; V < W.length; V++)
                if (Z[V] !== W[V]) {
                    K = !1;
                    break
                } if (K) {
                Y = H89[I], J = W.length;
                break
            }
        }
    }
    if (!Y) return !1;
    if (Z[0] === "git" && Z[1] === "ls-remote")
        for (let I = 2; I < Z.length; I++) {
            let W = Z[I];
            if (W && !W.startsWith("-")) {
                if (W.includes("://")) return !1;
                if (W.includes("@") || W.includes(":")) return !1;
                if (W.includes("$")) return !1
            }
        }
    let X = J;
    while (X < Z.length) {
        let I = Z[X];
        if (!I) {
            X++;
            continue
        }
        if (Z[0] === "xargs" && (!I.startsWith("-") || I === "--")) {
            if (I === "--" && X + 1 < Z.length) X++, I = Z[X];
            if (I && U97.includes(I)) break;
            return !1
        }
        if (I === "--") {
            X++;
            break
        }
        if (I.startsWith("-") && I.length > 1 && W89.test(I)) {
            let [W, ...K] = I.split("="), V = K.join("=");
            if (!W) return !1;
            let H = Y.safeFlags[W];
            if (!H) {
                if (Z[0] === "git" && W.match(/^-\d+$/)) {
                    X++;
                    continue
                }
                if ((Z[0] === "grep" || Z[0] === "rg") && W.startsWith("-") && !W.startsWith("--") && W.length > 2) {
                    let D = W.substring(0, 2),
                        F = W.substring(2);
                    if (Y.safeFlags[D] && /^\d+$/.test(F)) {
                        let E = Y.safeFlags[D];
                        if (E === "number" || E === "string")
                            if (D89(F, E)) {
                                X++;
                                continue
                            } else return !1
                    }
                }
                if (W.startsWith("-") && !W.startsWith("--") && W.length > 2) {
                    for (let D = 1; D < W.length; D++) {
                        let F = "-" + W[D];
                        if (!Y.safeFlags[F]) return !1
                    }
                    X++;
                    continue
                } else return !1
            }
            if (H === "none") {
                if (V) return !1;
                X++
            } else {
                let D;
                if (V) D = V, X++;
                else {
                    if (X + 1 >= Z.length || Z[X + 1] && Z[X + 1].startsWith("-") && Z[X + 1].length > 1 && W89.test(Z[X + 1])) return !1;
                    D = Z[X + 1] || "", X += 2
                }
                if (H === "string" && D.startsWith("-"))
                    if (W === "--sort" && Z[0] === "git" && D.match(/^-[a-zA-Z]/));
                    else return !1;
                if (!D89(D, H)) return !1
            }
        } else X++
    }
    if (Y.regex && !Y.regex.test(A)) return !1;
    if (!Y.regex && /`/.test(A)) return !1;
    if (!Y.regex && (Z[0] === "rg" || Z[0] === "grep") && /[\n\r]/.test(A)) return !1;
    if (Y.additionalCommandIsDangerousCallback && Y.additionalCommandIsDangerousCallback(A)) return !1;
    return !0
}

