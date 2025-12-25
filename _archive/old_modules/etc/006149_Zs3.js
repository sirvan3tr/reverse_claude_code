async function Zs3() {
    try {
        let A = k81();
        for (let Q of A) {
            let B = PA2(Q);
            if (!B) {
                try {
                    jA().unlinkSync(Q)
                } catch (Y) {
                    t(Y)
                }
                continue
            }
            let G = await gA2(B.runningInWindows, B.port),
                Z = !1;
            if (B.pid) {
                if (!TA2(B.pid)) {
                    if (kQ() !== "wsl") Z = !0;
                    else if (!await t30(G, B.port)) Z = !0
                }
            } else if (!await t30(G, B.port)) Z = !0;
            if (Z) try {
                jA().unlinkSync(Q)
            } catch (Y) {
                t(Y)
            }
        }
    } catch (A) {
        t(A)
    }
}
