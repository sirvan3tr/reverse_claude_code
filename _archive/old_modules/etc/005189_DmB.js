async function DmB(A, Q) {
    let B = [];
    for (let G of A) {
        let [Z, ...Y] = G, J = await VmB.execFile(Z, Y, {
            encoding: "utf8",
            timeout: Q
        });
        B.push(J)
    }
    return B
}
