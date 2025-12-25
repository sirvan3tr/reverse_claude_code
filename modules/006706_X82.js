function X82(A, Q) {
    let B = jA();
    if (!B.existsSync(A)) throw Error(`Hooks file not found at ${A} for plugin ${Q}. If the manifest declares hooks, the file must exist.`);
    let G = B.readFileSync(A, {
            encoding: "utf-8"
        }),
        Z = JSON.parse(G);
    return o02.parse(Z).hooks
}

