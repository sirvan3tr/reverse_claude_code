async function jV(A) {
    let Q = o50(A);
    if (Q) return Q;
    let B = A.split("@");
    if (B.length !== 2) return null;
    let G = B[0],
        Z = B[1];
    try {
        let J = (await t3())[Z];
        if (!J) return null;
        let I = (await W$(Z)).plugins.find((W) => W.name === G);
        if (!I) return null;
        return {
            entry: I,
            marketplaceInstallLocation: J.installLocation
        }
    } catch (Y) {
        return k(`Could not find plugin ${A}: ${Y instanceof Error?Y.message:String(Y)}`, {
            level: "debug"
        }), null
    }
}
