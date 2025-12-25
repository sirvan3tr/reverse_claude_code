function zg1() {
    let A = dj();
    if (!A) return;
    return {
        cert: A.cert,
        key: A.key,
        passphrase: A.passphrase
    }
}

