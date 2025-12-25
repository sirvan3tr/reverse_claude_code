function CEB(A, Q) {
    let B = [];
    for (let G of A) {
        let Z = WT(G);
        if (IT(Z)) {
            let Y = bA1(Z);
            B.push("(deny file-write-unlink", `  (regex ${xN(Y)})`, `  (with message "${Q}"))`);
            let J = Z.split(/[*?[\]]/)[0];
            if (J && J !== "/") {
                let X = J.endsWith("/") ? J.slice(0, -1) : yg.dirname(J);
                B.push("(deny file-write-unlink", `  (literal ${xN(X)})`, `  (with message "${Q}"))`);
                for (let I of FEB(X)) B.push("(deny file-write-unlink", `  (literal ${xN(I)})`, `  (with message "${Q}"))`)
            }
        } else {
            B.push("(deny file-write-unlink", `  (subpath ${xN(Z)})`, `  (with message "${Q}"))`);
            for (let Y of FEB(Z)) B.push("(deny file-write-unlink", `  (literal ${xN(Y)})`, `  (with message "${Q}"))`)
        }
    }
    return B
}

