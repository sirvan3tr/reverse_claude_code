async function WQ2(A, Q) {
    let B = await t3(),
        G = B[A];
    if (!G) throw Error(`Marketplace '${A}' not found. Available marketplaces: ${Object.keys(B).join(", ")}`);
    if (G.autoUpdate === Q) return;
    B[A] = {
        ...G,
        autoUpdate: Q
    }, await jWA(B), k(`Set autoUpdate=${Q} for marketplace: ${A}`)
}
