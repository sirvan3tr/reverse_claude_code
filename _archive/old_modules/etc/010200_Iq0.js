async function Iq0() {
    Z70().catch((B) => {
        t(B instanceof Error ? B : Error(String(B)))
    });
    let A = B70(),
        Q = Object.keys(A.plugins);
    return k(`Found ${Q.length} installed plugins (V2 format)`), Q
}
