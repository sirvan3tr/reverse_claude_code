function do2() {
    let A = jA(),
        Q = EK1(vQ(), bo2),
        B = h0();
    try {
        if (!A.existsSync(Q)) return;
        let G = A.readdirSync(Q);
        for (let Z of G) {
            if (Z.name === B) continue;
            let Y = EK1(Q, Z.name);
            try {
                A.rmSync(Y, {
                    recursive: !0,
                    force: !0
                }), k(`Cleaned up old image cache: ${Y}`)
            } catch {}
        }
        try {
            if (A.isDirEmptySync(Q)) A.rmdirSync(Q)
        } catch {}
    } catch {}
}
