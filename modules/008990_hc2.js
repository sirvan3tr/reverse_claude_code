function hc2(A, Q, B) {
    let G = [],
        Z = !1;
    for (let Y = Q; Y < B; Y++) {
        let J = A[Y];
        if (typeof J === "string" && /^[012]$/.test(J) && Y + 2 < B && L$0(A[Y + 1])) {
            let X = A[Y + 1],
                I = A[Y + 2];
            if (X.op === ">&" && typeof I === "string" && /^[012]$/.test(I)) {
                G.push(`${J}>&${I}`), Y += 2;
                continue
            }
            if (X.op === ">" && I === "/dev/null") {
                G.push(`${J}>/dev/null`), Y += 2;
                continue
            }
            if (X.op === ">" && typeof I === "string" && I.startsWith("&")) {
                let W = I.slice(1);
                if (/^[012]$/.test(W)) {
                    G.push(`${J}>&${W}`), Y += 2;
                    continue
                }
            }
        }
        if (typeof J === "string")
            if (!Z && vr5(J)) {
                let I = J.indexOf("="),
                    W = J.slice(0, I),
                    K = J.slice(I + 1),
                    V = t6([K]);
                G.push(`${W}=${V}`)
            } else Z = !0, G.push(t6([J]));
        else if (L$0(J)) {
            if (J.op === "glob" && "pattern" in J) G.push(J.pattern);
            else if (G.push(J.op), kr5(J.op)) Z = !1
        }
    }
    return G
}

