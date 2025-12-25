async function GFB() {
    if (Pg.length === 0) return;
    let A;
    try {
        let Q = eDB(vQ(), "history.jsonl"),
            B = jA();
        if (!B.existsSync(Q)) B.writeFileSync(Q, "", {
            encoding: "utf8",
            flush: !0,
            mode: 384
        });
        A = await AFB.lock(Q, {
            stale: 1e4,
            retries: {
                retries: 3,
                minTimeout: 50
            }
        });
        let G = Pg.map((Z) => JSON.stringify(Z) + `
`);
        Pg = [], B.appendFileSync(Q, G.join(""), {
            mode: 384
        })
    } catch (Q) {
        k(`Failed to write prompt history: ${Q}`)
    } finally {
        if (A) await A()
    }
}
