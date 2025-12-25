function C93(A, Q) {
    if (!A) return ["(allow file-read*)"];
    let B = [];
    B.push("(allow file-read*)");
    for (let G of A.denyOnly || []) {
        let Z = WT(G);
        if (IT(Z)) {
            let Y = bA1(Z);
            B.push("(deny file-read*", `  (regex ${xN(Y)})`, `  (with message "${Q}"))`)
        } else B.push("(deny file-read*", `  (subpath ${xN(Z)})`, `  (with message "${Q}"))`)
    }
    return B.push(...CEB(A.denyOnly || [], Q)), B
}

