function PK9() {
    if (!qFA()) throw Error("Scratchpad directory feature is not enabled");
    let A = jA(),
        Q = ID1();
    if (!A.existsSync(Q)) A.mkdirSync(Q);
    return Q
}

