function ds(A, Q, B) {
    if (!MM0) throw Error("Config accessed before allowed.");
    let G = jA();
    if (!G.existsSync(A)) {
        let Z = `${A}.backup`;
        if (G.existsSync(Z)) process.stdout.write(`
Claude configuration file not found at: ${A}
A backup file exists at: ${Z}
You can manually restore it by running: cp "${Z}" "${A}"

`);
        return sf(Q)
    }
    try {
        let Z = G.readFileSync(A, {
            encoding: "utf-8"
        });
        try {
            let Y = JSON.parse(B5A(Z));
            return {
                ...sf(Q),
                ...Y
            }
        } catch (Y) {
            let J = Y instanceof Error ? Y.message : String(Y);
            throw new HU(J, A, Q)
        }
    } catch (Z) {
        if (Z instanceof HU && B) throw Z;
        if (Z instanceof HU) {
            k(`Config file corrupted, resetting to defaults: ${Z.message}`, {
                level: "error"
            }), t(Z), n("tengu_config_parse_error", {
                has_backup: G.existsSync(`${A}.backup`)
            }), process.stdout.write(`
Claude configuration file at ${A} is corrupted: ${Z.message}
`);
            let Y = `${A}.corrupted.${Date.now()}`;
            try {
                G.copyFileSync(A, Y), k(`Corrupted config backed up to: ${Y}`, {
                    level: "error"
                })
            } catch {}
            let J = `${A}.backup`;
            if (process.stdout.write(`
Claude configuration file at ${A} is corrupted
The corrupted file has been backed up to: ${Y}
`), G.existsSync(J)) process.stdout.write(`A backup file exists at: ${J}
You can manually restore it by running: cp "${J}" "${A}"

`);
            else process.stdout.write(`
`)
        }
        return sf(Q)
    }
}

