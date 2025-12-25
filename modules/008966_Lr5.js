function Lr5(A, Q) {
    let B = jA(),
        G = [".ignore", ".rgignore"],
        Z = [...new Set([A, Q])],
        Y = Tc2.default(),
        J = !1;
    for (let X of Z)
        for (let I of G) {
            let W = TW.join(X, I);
            if (B.existsSync(W)) try {
                let K = B.readFileSync(W, {
                    encoding: "utf8"
                });
                Y.add(K), J = !0, k(`[FileIndex] loaded ignore patterns from ${W}`)
            } catch {}
        }
    return J ? Y : null
}
