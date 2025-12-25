async function IQ2() {
    let A = await t3();
    for (let [Q, B] of Object.entries(A)) try {
        await n50(B.source), A[Q].lastUpdated = new Date().toISOString()
    } catch (G) {
        k(`Failed to refresh marketplace ${Q}: ${G instanceof Error?G.message:String(G)}`, {
            level: "error"
        })
    }
    await jWA(A)
}
