function aO0(A, Q = {}) {
    let {
        terminalWidth: B = 80,
        showMonthLabels: G = !0
    } = Q, Z = 4, Y = B - 4, J = Math.min(52, Math.max(10, Y)), X = new Map;
    for (let L of A) X.set(L.date, L);
    let I = pZ7(A),
        W = new Date;
    W.setHours(0, 0, 0, 0);
    let K = new Date(W);
    K.setDate(W.getDate() - W.getDay());
    let V = new Date(K);
    V.setDate(V.getDate() - (J - 1) * 7);
    let H = Array.from({
            length: 7
        }, () => Array(J).fill("")),
        D = [],
        F = -1,
        E = new Date(V);
    for (let L = 0; L < J; L++)
        for (let N = 0; N < 7; N++) {
            if (E > W) {
                H[N][L] = " ", E.setDate(E.getDate() + 1);
                continue
            }
            let M = td(E),
                R = X.get(M);
            if (N === 0) {
                let P = E.getMonth();
                if (P !== F) D.push({
                    month: P,
                    week: L
                }), F = P
            }
            let j = cZ7(R?.messageCount || 0, I);
            H[N][L] = lZ7(j), E.setDate(E.getDate() + 1)
        }
    let z = [];
    if (G) {
        let L = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            N = D.map((j) => j.month),
            M = Math.floor(J / Math.max(N.length, 1)),
            R = N.map((j) => L[j].padEnd(M)).join("");
        z.push("    " + R)
    }
    let $ = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    for (let L = 0; L < 7; L++) {
        let M = ([1, 3, 5].includes(L) ? $[L].padEnd(3) : "   ") + " " + H[L].join("");
        z.push(M)
    }
    return z.push(""), z.push("    Less " + [bs("░"), bs("▒"), bs("▓"), bs("█")].join(" ") + " More"), z.join(`
`)
}

