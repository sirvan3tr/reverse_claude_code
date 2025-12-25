function gT2(A, Q) {
    if (!Q.applyRegexFlags || !A.flags) return A.source;
    let B = {
            i: A.flags.includes("i"),
            m: A.flags.includes("m"),
            s: A.flags.includes("s")
        },
        G = B.i ? A.source.toLowerCase() : A.source,
        Z = "",
        Y = !1,
        J = !1,
        X = !1;
    for (let I = 0; I < G.length; I++) {
        if (Y) {
            Z += G[I], Y = !1;
            continue
        }
        if (B.i) {
            if (J) {
                if (G[I].match(/[a-z]/)) {
                    if (X) Z += G[I], Z += `${G[I-2]}-${G[I]}`.toUpperCase(), X = !1;
                    else if (G[I + 1] === "-" && G[I + 2]?.match(/[a-z]/)) Z += G[I], X = !0;
                    else Z += `${G[I]}${G[I].toUpperCase()}`;
                    continue
                }
            } else if (G[I].match(/[a-z]/)) {
                Z += `[${G[I]}${G[I].toUpperCase()}]`;
                continue
            }
        }
        if (B.m) {
            if (G[I] === "^") {
                Z += `(^|(?<=[\r
]))`;
                continue
            } else if (G[I] === "$") {
                Z += `($|(?=[\r
]))`;
                continue
            }
        }
        if (B.s && G[I] === ".") {
            Z += J ? `${G[I]}\r
` : `[${G[I]}\r
]`;
            continue
        }
        if (Z += G[I], G[I] === "\\") Y = !0;
        else if (J && G[I] === "]") J = !1;
        else if (!J && G[I] === "[") J = !0
    }
    try {
        new RegExp(Z)
    } catch {
        return console.warn(`Could not convert regex pattern at ${Q.currentPath.join("/")} to a flag-independent form! Falling back to the flag-ignorant source`), A.source
    }
    return Z
}
