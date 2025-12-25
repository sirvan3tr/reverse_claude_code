async function n65(A, Q) {
    let B = jA(),
        G = H3(vQ(), "plugins", "npm-cache");
    B.mkdirSync(G);
    let Z = H3(G, "node_modules", A);
    if (!B.existsSync(Z)) {
        k(`Installing npm package ${A} to cache`);
        let J = await WQ("npm", ["install", A, "--prefix", G], {
            useCwd: !1
        });
        if (J.code !== 0) throw Error(`Failed to install npm package: ${J.stderr}`)
    }
    qPA(Z, Q), k(`Copied npm package ${A} from cache to ${Q}`)
}
