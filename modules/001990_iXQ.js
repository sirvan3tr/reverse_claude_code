function iXQ(A, Q, B, G) {
    let Z = 0,
        Y = "";
    do {
        let J = A[G - 1] === "\r";
        Y += A.slice(Z, J ? G - 1 : G) + Q + (J ? `\r
` : `
`) + B, Z = G + 1, G = A.indexOf(`
`, Z)
    } while (G !== -1);
    return Y += A.slice(Z), Y
}
