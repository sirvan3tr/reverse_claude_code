async function zR0() {
    if (kfA.length === 0) return;
    let A = [...kfA];
    kfA = [];
    try {
        await SQ.post(pW7, A, {
            headers: {
                "Content-Type": "application/json",
                "DD-API-KEY": cW7
            },
            timeout: nW7
        })
    } catch (Q) {
        t(Q instanceof Error ? Q : Error(String(Q)))
    }
}

