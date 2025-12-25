async function jWA(A) {
    let Q = l50.safeParse(A),
        B = L31();
    if (!Q.success) throw new HU(`Invalid marketplace config: ${Q.error.message}`, B, A);
    let G = jA(),
        Z = K$(B, "..");
    G.mkdirSync(Z), G.writeFileSync(B, JSON.stringify(Q.data, null, 2), {
        encoding: "utf-8",
        flush: !0
    })
}
