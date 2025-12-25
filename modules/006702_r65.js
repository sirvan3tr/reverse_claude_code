async function r65(A, Q) {
    let B = jA();
    if (!B.existsSync(A)) throw Error(`Source path does not exist: ${A}`);
    qPA(A, Q);
    let G = H3(Q, ".git");
    if (B.existsSync(G)) B.rmSync(G, {
        recursive: !0,
        force: !0
    })
}

