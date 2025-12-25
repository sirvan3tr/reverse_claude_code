async function FP(A, Q) {
    if (!rBA(A)) {
        if (hTA(A)) throw Error(`Marketplace source '${RWA(A)}' is blocked by enterprise policy.`);
        let J = MWA() || [];
        throw Error(`Marketplace source '${RWA(A)}' is blocked by enterprise policy. ` + (J.length > 0 ? `Allowed sources: ${J.map((X)=>RWA(X)).join(", ")}` : "No external marketplaces are allowed."))
    }
    let {
        marketplace: B,
        cachePath: G
    } = await n50(A, Q), Z = n02(B.name, A);
    if (Z) throw Error(Z);
    let Y = await t3();
    if (Y[B.name]) throw Error(`Marketplace '${B.name}' is already installed. Please remove it first using '/plugin marketplace remove ${B.name}' if you want to re-install it.`);
    return Y[B.name] = {
        source: A,
        installLocation: G,
        lastUpdated: new Date().toISOString()
    }, await jWA(Y), k(`Added marketplace source: ${B.name}`), {
        name: B.name
    }
}
