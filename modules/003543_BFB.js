async function* BFB() {
    let A = nQ(),
        Q = 0;
    for await (let B of IA1()) {
        if (!B || typeof B.project !== "string") continue;
        if (B.project === A) {
            if (yield B, Q++, Q >= _B3) break
        }
    }
}
