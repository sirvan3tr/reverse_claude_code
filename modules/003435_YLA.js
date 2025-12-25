var YLA = U(($KG, THB) => {
    var {
        familySync: i13,
        versionSync: n13
    } = xeA(), {
        runtimePlatformArch: a13,
        isUnsupportedNodeRuntime: jHB,
        prebuiltPlatforms: o13,
        minimumLibvipsVersion: r13
    } = Xi1(), G0A = a13(), s13 = [`../src/build/Release/sharp-${G0A}.node`, "../src/build/Release/sharp-wasm32.node", `@img/sharp-${G0A}/sharp.node`, "@img/sharp-wasm32/sharp.node"], Ii1, peA = [];
    for (let A of s13) try {
        Ii1 = LA(A);
        break
    } catch (Q) {
        peA.push(Q)
    }
    if (Ii1) THB.exports = Ii1;
    else {
        let [A, Q, B] = ["linux", "darwin", "win32"].map((Y) => G0A.startsWith(Y)), G = [`Could not load the "sharp" module using the ${G0A} runtime`];
        peA.forEach((Y) => {
            if (Y.code !== "MODULE_NOT_FOUND") G.push(`${Y.code}: ${Y.message}`)
        });
        let Z = peA.map((Y) => Y.message).join(" ");
        if (G.push("Possible solutions:"), jHB()) {
            let {
                found: Y,
                expected: J
            } = jHB();
            G.push("- Please upgrade Node.js:", `    Found ${Y}`, `    Requires ${J}`)
        } else if (o13.includes(G0A)) {
            let [Y, J] = G0A.split("-"), X = Y.endsWith("musl") ? " --libc=musl" : "";
            G.push("- Ensure optional dependencies can be installed:", "    npm install --include=optional sharp", "- Ensure your package manager supports multi-platform installation:", "    See https://sharp.pixelplumbing.com/install#cross-platform", "- Add platform-specific dependencies:", `    npm install --os=${Y.replace("musl","")}${X} --cpu=${J} sharp`)
        } else G.push(`- Manually install libvips >= ${r13}`, "- Add experimental WebAssembly-based dependencies:", "    npm install --cpu=wasm32 sharp", "    npm install @img/sharp-wasm32");
        if (A && /(symbol not found|CXXABI_)/i.test(Z)) try {
            let {
                config: Y
            } = LA(`@img/sharp-libvips-${G0A}/package`), J = `${i13()} ${n13()}`, X = `${Y.musl?"musl":"glibc"} ${Y.musl||Y.glibc}`;
            G.push("- Update your OS:", `    Found ${J}`, `    Requires ${X}`)
        } catch (Y) {}
        if (A && /\/snap\/core[0-9]{2}/.test(Z)) G.push("- Remove the Node.js Snap, which does not support native modules", "    snap remove node");
        if (Q && /Incompatible library version/.test(Z)) G.push("- Update Homebrew:", "    brew update && brew upgrade vips");
        if (peA.some((Y) => Y.code === "ERR_DLOPEN_DISABLED")) G.push("- Run Node.js without using the --no-addons flag");
        if (B && /The specified procedure could not be found/.test(Z)) G.push("- Using the canvas package on Windows?", "    See https://sharp.pixelplumbing.com/install#canvas-and-windows", "- Check for outdated versions of sharp in the dependency tree:", "    npm ls sharp");
        throw G.push("- Consult the installation documentation:", "    See https://sharp.pixelplumbing.com/install"), Error(G.join(`
`))
    }
});
