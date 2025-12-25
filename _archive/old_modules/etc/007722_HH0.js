async function HH0() {
    if (!uZ(!0) && !q9()) return;
    if (ty()) return;
    if (!0) {
        let Z = await jY1();
        if (Z.hasError || !Z.vcsAccountLinkingEnabled) return
    }
    let [B, G] = await Promise.all([tS5(), eS5()]);
    if (B || G) Gj2(B?.username ?? "", B?.hostname ?? "", G ?? "")
}
