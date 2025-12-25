function dY1() {
    let [A] = LQ(), {
        teamContext: Q
    } = A, [, B] = mY1.useState(0);
    if (mY1.useEffect(() => {
            if (!sU() || Q && !qM2(Q)) return;
            let G = null,
                Z = null,
                Y = null,
                J = null;

            function X() {
                let H = wT(),
                    D = E11(H);
                if (uY1 = D, D.some((E) => E.status === "open") || D.length === 0) {
                    if (uxA = null, G) clearTimeout(G), G = null
                } else if (uxA === null) uxA = Date.now(), G = setTimeout(() => {
                    B((E) => E + 1)
                }, NM2);
                if (B((E) => E + 1), Y) clearTimeout(Y);
                Y = setTimeout(I, yP5)
            }

            function I() {
                if (Z) clearTimeout(Z);
                Z = setTimeout(X, xP5)
            }
            X();
            let W = DCB(I),
                K = wT(),
                V = $JA(K);
            if (SP5(V)) try {
                J = PP5(V, I)
            } catch {}
            return () => {
                if (W(), J) J.close();
                if (Y) clearTimeout(Y);
                if (Z) clearTimeout(Z);
                if (G) clearTimeout(G)
            }
        }, [Q]), !uY1 || uY1.length === 0) return;
    if (uxA !== null && Date.now() - uxA >= NM2) return;
    return uY1
}
