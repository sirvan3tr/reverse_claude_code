async function _WA(A, Q, B, G) {
    let Z = jA();
    if (Z.existsSync(Q)) {
        if (!Z.existsSync(K$(Q, ".git"))) throw Error(`Cache directory exists at ${Q} but is not a git repository. Please remove it manually and try again.`);
        jR(G, "Updating existing marketplace cache…");
        let X = await RA5(Q, B);
        if (X.code !== 0) {
            k(`Failed to update marketplace cache: ${X.stderr}`, {
                level: "error"
            }), jR(G, "Update failed, cleaning up and re-cloning…");
            try {
                Z.rmSync(Q, {
                    recursive: !0,
                    force: !0
                })
            } catch (I) {
                let W = I instanceof Error ? I.message : String(I);
                throw Error(`Failed to clean up existing marketplace directory. Please manually delete the directory at ${Q} and try again.

Technical details: ${W}`)
            }
        } else return
    }
    let Y = B ? ` (ref: ${B})` : "";
    jR(G, `Cloning repository: ${A}${Y}`);
    let J = await jA5(A, Q, B);
    if (J.code !== 0) throw Error(`Failed to clone marketplace repository: ${J.stderr}`);
    jR(G, "Clone complete, validating marketplace…")
}

