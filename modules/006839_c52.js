function c52(A) {
    let Q = A.getAllServers(),
        B = [],
        G = 0,
        Z = new Map;
    for (let [J, X] of Q.entries()) try {
        if (!X || typeof X.onNotification !== "function") {
            let I = !X ? "Server instance is null/undefined" : "Server instance has no onNotification method";
            B.push({
                serverName: J,
                error: I
            });
            let W = Error(`${I} for ${J}`);
            t(W), k(`Skipping handler registration for ${J}: ${I}`);
            continue
        }
        X.onNotification("textDocument/publishDiagnostics", async (I) => {
            k(`[PASSIVE DIAGNOSTICS] Handler invoked for ${J}! Params type: ${typeof I}`);
            try {
                if (!I || typeof I !== "object" || !("uri" in I) || !("diagnostics" in I)) {
                    let H = Error(`LSP server ${J} sent invalid diagnostic params (missing uri or diagnostics)`);
                    t(H), k(`Invalid diagnostic params from ${J}: ${JSON.stringify(I)}`);
                    return
                }
                let W = I;
                k(`Received diagnostics from ${J}: ${W.diagnostics.length} diagnostic(s) for ${W.uri}`);
                let K = j55(W),
                    V = K[0];
                if (!V || K.length === 0 || V.diagnostics.length === 0) {
                    k(`Skipping empty diagnostics from ${J} for ${W.uri}`);
                    return
                }
                try {
                    u52({
                        serverName: J,
                        files: K
                    }), k(`LSP Diagnostics: Registered ${K.length} diagnostic file(s) from ${J} for async delivery`), Z.delete(J)
                } catch (H) {
                    let D = H instanceof Error ? H : Error(`Failed to register LSP diagnostics: ${String(H)}`);
                    t(D), k(`Error registering LSP diagnostics from ${J}: URI: ${W.uri}, Diagnostic count: ${V.diagnostics.length}, Error: ${D.message}`);
                    let F = Z.get(J) || {
                        count: 0,
                        lastError: ""
                    };
                    if (F.count++, F.lastError = D.message, Z.set(J, F), F.count >= 3) k(`WARNING: LSP diagnostic handler for ${J} has failed ${F.count} times consecutively. Last error: ${F.lastError}. This may indicate a problem with the LSP server or diagnostic processing. Check logs for details.`)
                }
            } catch (W) {
                let K = W instanceof Error ? W : Error(`Unexpected error in diagnostic handler: ${String(W)}`);
                t(K), k(`Unexpected error processing diagnostics from ${J}: ${K.message}`);
                let V = Z.get(J) || {
                    count: 0,
                    lastError: ""
                };
                if (V.count++, V.lastError = K.message, Z.set(J, V), V.count >= 3) k(`WARNING: LSP diagnostic handler for ${J} has failed ${V.count} times consecutively. Last error: ${V.lastError}. This may indicate a problem with the LSP server or diagnostic processing. Check logs for details.`)
            }
        }), k(`Registered diagnostics handler for ${J}`), G++
    } catch (I) {
        let W = I instanceof Error ? I : Error(`Handler registration failed: ${String(I)}`);
        B.push({
            serverName: J,
            error: W.message
        }), t(W), k(`Failed to register diagnostics handler for ${J}: Error: ${W.message}`)
    }
    let Y = Q.size;
    if (B.length > 0) {
        let J = B.map((X) => `${X.serverName} (${X.error})`).join(", ");
        t(Error(`Failed to register diagnostics for ${B.length} LSP server(s): ${J}`)), k(`LSP notification handler registration: ${G}/${Y} succeeded. Failed servers: ${J}. Diagnostics from failed servers will not be delivered.`)
    } else k(`LSP notification handlers registered successfully for all ${Y} server(s)`);
    return {
        totalServers: Y,
        successCount: G,
        registrationErrors: B,
        diagnosticFailures: Z
    }
}
