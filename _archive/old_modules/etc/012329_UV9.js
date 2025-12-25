async function UV9() {
    pW("Initializing...");
    let A = new wV9,
        Q = new qV9;
    await A.start();
    while (!0) {
        let B = await Q.read();
        if (B === null) break;
        await A.handleMessage(B)
    }
    await A.stop()
}
