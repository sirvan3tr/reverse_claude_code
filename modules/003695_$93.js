function $93(A, Q, B = !1) {
    if (!A) return ["(allow file-write*)"];
    let G = [],
        Z = w93();
    for (let J of Z) {
        let X = WT(J);
        G.push("(allow file-write*", `  (subpath ${xN(X)})`, `  (with message "${Q}"))`)
    }
    for (let J of A.allowOnly || []) {
        let X = WT(J);
        if (IT(X)) {
            let I = bA1(X);
            G.push("(allow file-write*", `  (regex ${xN(I)})`, `  (with message "${Q}"))`)
        } else G.push("(allow file-write*", `  (subpath ${xN(X)})`, `  (with message "${Q}"))`)
    }
    let Y = [...A.denyWithinAllow || [], ...E93(B)];
    for (let J of Y) {
        let X = WT(J);
        if (IT(X)) {
            let I = bA1(X);
            G.push("(deny file-write*", `  (regex ${xN(I)})`, `  (with message "${Q}"))`)
        } else G.push("(deny file-write*", `  (subpath ${xN(X)})`, `  (with message "${Q}"))`)
    }
    return G.push(...CEB(Y, Q)), G
}

