function SKA(A, Q, B, G) {
    let Z = Q;
    if (G === "CRLF") Z = Q.split(`
`).join(`\r
`);
    dR(A, Z, {
        encoding: B
    })
}

