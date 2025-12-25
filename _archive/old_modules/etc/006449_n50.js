async function n50(A, Q) {
    let B = jA(),
        G = YQ2();
    B.mkdirSync(G);
    let Z, Y, J = !1,
        X = PA5(A);
    try {
        switch (A.source) {
            case "url": {
                Z = K$(G, `${X}.json`), J = !0, await JQ2(A.url, Z, A.headers, Q), Y = Z;
                break
            }
            case "github": {
                let V = `git@github.com:${A.repo}.git`,
                    H = `https://github.com/${A.repo}.git`;
                Z = K$(G, X), J = !0;
                let D = null;
                if (await _A5()) {
                    jR(Q, `Cloning via SSH: ${V}`);
                    try {
                        await _WA(V, Z, A.ref, Q)
                    } catch (E) {
                        if (D = E instanceof Error ? E : Error(String(E)), t(D), jR(Q, `SSH clone failed, retrying with HTTPS: ${H}`), k(`SSH clone failed for ${A.repo} despite SSH being configured, falling back to HTTPS`, {
                                level: "info"
                            }), B.existsSync(Z)) B.rmSync(Z, {
                            recursive: !0,
                            force: !0
                        });
                        try {
                            await _WA(H, Z, A.ref, Q), D = null
                        } catch (z) {
                            D = z instanceof Error ? z : Error(String(z)), t(D)
                        }
                    }
                } else {
                    jR(Q, `SSH not configured, cloning via HTTPS: ${H}`), k(`SSH not configured for GitHub, using HTTPS for ${A.repo}`, {
                        level: "info"
                    });
                    try {
                        await _WA(H, Z, A.ref, Q)
                    } catch (E) {
                        if (D = E instanceof Error ? E : Error(String(E)), t(D), jR(Q, `HTTPS clone failed, retrying with SSH: ${V}`), k(`HTTPS clone failed for ${A.repo} (${D.message}), falling back to SSH`, {
                                level: "info"
                            }), B.existsSync(Z)) B.rmSync(Z, {
                            recursive: !0,
                            force: !0
                        });
                        try {
                            await _WA(V, Z, A.ref, Q), D = null
                        } catch (z) {
                            D = z instanceof Error ? z : Error(String(z)), t(D)
                        }
                    }
                }
                if (D) throw D;
                Y = K$(Z, A.path || ".claude-plugin/marketplace.json");
                break
            }
            case "git": {
                Z = K$(G, X), J = !0, await _WA(A.url, Z, A.ref, Q), Y = K$(Z, A.path || ".claude-plugin/marketplace.json");
                break
            }
            case "npm":
                throw Error("NPM marketplace sources not yet implemented");
            case "file": {
                Y = A.path, Z = A.path, J = !1;
                break
            }
            case "directory": {
                Y = K$(A.path, ".claude-plugin", "marketplace.json"), Z = A.path, J = !1;
                break
            }
            default:
                throw Error("Unsupported marketplace source type")
        }
        if (!B.existsSync(Y)) throw Error(`Marketplace file not found at ${Y}`);
        let I = XQ2(Y, qWA),
            W = K$(G, I.name),
            K = A.source === "file" || A.source === "directory";
        if (Z !== W && !K) try {
            if (B.existsSync(W)) {
                try {
                    Q?.("Cleaning up old marketplace cache…")
                } catch (V) {
                    k(`Progress callback error: ${V instanceof Error?V.message:String(V)}`, {
                        level: "warn"
                    })
                }
                B.rmSync(W, {
                    recursive: !0,
                    force: !0
                })
            }
            B.renameSync(Z, W), Z = W, J = !1
        } catch (V) {
            let H = V instanceof Error ? V.message : String(V);
            throw Error(`Failed to finalize marketplace cache. Please manually delete the directory at ${W} if it exists and try again.

Technical details: ${H}`)
        }
        return {
            marketplace: I,
            cachePath: Z
        }
    } catch (I) {
        if (J && Z && A.source !== "file" && A.source !== "directory") try {
            if (B.existsSync(Z)) B.rmSync(Z, {
                recursive: !0,
                force: !0
            })
        } catch (W) {
            k(`Warning: Failed to clean up temporary marketplace cache at ${Z}: ${W instanceof Error?W.message:String(W)}`, {
                level: "warn"
            })
        }
        throw I
    }
}
