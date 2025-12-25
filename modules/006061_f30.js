async function f30(A) {
    if (!A) A = 43;
    if (A < 43 || A > 128) throw `Expected a length between 43 and 128. Received ${A}.`;
    let Q = await Mr3(A),
        B = await Rr3(Q);
    return {
        code_verifier: Q,
        code_challenge: B
    }
}
