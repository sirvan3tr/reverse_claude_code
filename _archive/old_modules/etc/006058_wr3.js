function wr3(A) {
    let Q = [],
        B = "",
        G = 0;
    for (; G < A.length;) {
        let Z = A.indexOf("\r", G),
            Y = A.indexOf(`
`, G),
            J = -1;
        if (Z !== -1 && Y !== -1 ? J = Math.min(Z, Y) : Z !== -1 ? J = Z : Y !== -1 && (J = Y), J === -1) {
            B = A.slice(G);
            break
        } else {
            let X = A.slice(G, J);
            Q.push(X), G = J + 1, A[G - 1] === "\r" && A[G] === `
` && G++
        }
    }
    return [Q, B]
}
