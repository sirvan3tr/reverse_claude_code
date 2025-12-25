async function K12(A, Q) {
    gq(tN(A));
    let B = OR();
    try {
        let G = await Q12(A, Q) || [],
            Z = jA(),
            Y = vK(xa);
        try {
            Z.statSync(Y)
        } catch {
            Z.mkdirSync(Y)
        }
        let J = HWA(A);
        if (Z.existsSync(J)) Z.unlinkSync(J);
        for (let X of G) Z.appendFileSync(J, JSON.stringify(X) + `
`, {
            mode: 384
        });
        if (G.length === 0 && !Z.existsSync(J)) Z.writeFileSync(J, "", {
            encoding: "utf8",
            flush: !0,
            mode: 384
        });
        return k(`Hydrated ${G.length} entries from remote`), G.length > 0
    } catch (G) {
        return k(`Error hydrating session from remote: ${G}`), V3("error", "hydrate_remote_session_fail"), !1
    } finally {
        B.setRemoteIngressUrl(Q)
    }
}

