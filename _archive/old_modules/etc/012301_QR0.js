function QR0(A) {
    let Q = A.split("/");
    if (Q.length !== 2 || !Q[0] || !Q[1]) throw Error(`Invalid tool identifier '${A}'. Expected format: <server>/<tool>`);
    return {
        server: Q[0],
        tool: Q[1]
    }
}
