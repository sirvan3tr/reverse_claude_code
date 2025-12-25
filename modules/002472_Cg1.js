function Cg1() {
    let A = dj();
    if (!A) return {};
    let Q = {
            cert: A.cert,
            key: A.key,
            passphrase: A.passphrase
        },
        B = new Dg1({
            connect: Q,
            pipelining: 1
        });
    return k("mTLS: Created undici agent with custom certificates"), {
        dispatcher: B
    }
}

