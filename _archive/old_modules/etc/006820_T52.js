function T52(A, Q) {
    if (Q.restartOnCrash !== void 0) throw Error(`LSP server '${A}': restartOnCrash is not yet implemented. Remove this field from the configuration.`);
    if (Q.startupTimeout !== void 0) throw Error(`LSP server '${A}': startupTimeout is not yet implemented. Remove this field from the configuration.`);
    if (Q.shutdownTimeout !== void 0) throw Error(`LSP server '${A}': shutdownTimeout is not yet implemented. Remove this field from the configuration.`);
    let B = R52(A),
        G = "stopped",
        Z, Y, J = 0;
    async function X() {
        if (G === "running" || G === "starting") return;
        try {
            G = "starting", k(`Starting LSP server instance: ${A}`), await B.start(Q.command, Q.args || [], {
                env: Q.env,
                cwd: Q.workspaceFolder
            });
            let E = Q.workspaceFolder || t1(),
                z = `file://${E}`,
                $ = {
                    processId: process.pid,
                    initializationOptions: Q.initializationOptions ?? {},
                    workspaceFolders: [{
                        uri: z,
                        name: j52.basename(E)
                    }],
                    rootPath: E,
                    rootUri: z,
                    capabilities: {
                        workspace: {
                            configuration: !1,
                            workspaceFolders: !1
                        },
                        textDocument: {
                            synchronization: {
                                dynamicRegistration: !1,
                                willSave: !1,
                                willSaveWaitUntil: !1,
                                didSave: !0
                            },
                            publishDiagnostics: {
                                relatedInformation: !0,
                                tagSupport: {
                                    valueSet: [1, 2]
                                },
                                versionSupport: !1,
                                codeDescriptionSupport: !0,
                                dataSupport: !1
                            },
                            hover: {
                                dynamicRegistration: !1,
                                contentFormat: ["markdown", "plaintext"]
                            },
                            definition: {
                                dynamicRegistration: !1,
                                linkSupport: !0
                            },
                            references: {
                                dynamicRegistration: !1
                            },
                            documentSymbol: {
                                dynamicRegistration: !1,
                                hierarchicalDocumentSymbolSupport: !0
                            },
                            callHierarchy: {
                                dynamicRegistration: !1
                            }
                        },
                        general: {
                            positionEncodings: ["utf-16"]
                        }
                    }
                };
            await B.initialize($), G = "running", Z = new Date, k(`LSP server instance started: ${A}`)
        } catch (E) {
            throw G = "error", Y = E, t(E), E
        }
    }
    async function I() {
        if (G === "stopped" || G === "stopping") return;
        try {
            G = "stopping", await B.stop(), G = "stopped", k(`LSP server instance stopped: ${A}`)
        } catch (E) {
            throw G = "error", Y = E, t(E), E
        }
    }
    async function W() {
        try {
            await I()
        } catch (z) {
            let $ = Error(`Failed to stop LSP server '${A}' during restart: ${z.message}`);
            throw t($), $
        }
        J++;
        let E = Q.maxRestarts ?? 3;
        if (J > E) {
            let z = Error(`Max restart attempts (${E}) exceeded for server '${A}'`);
            throw t(z), z
        }
        try {
            await X()
        } catch (z) {
            let $ = Error(`Failed to start LSP server '${A}' during restart (attempt ${J}/${E}): ${z.message}`);
            throw t($), $
        }
    }

    function K() {
        return G === "running" && B.isInitialized
    }
    async function V(E, z) {
        if (!K()) {
            let N = Error(`Cannot send request to LSP server '${A}': server is ${G}${Y?`, last error: ${Y.message}`:""}`);
            throw t(N), N
        }
        let $;
        for (let N = 0; N <= pZ0; N++) try {
            return await B.sendRequest(E, z)
        } catch (M) {
            $ = M;
            let R = M.code;
            if (typeof R === "number" && R === D55 && N < pZ0) {
                let P = F55 * Math.pow(2, N);
                k(`LSP request '${E}' to '${A}' got ContentModified error, retrying in ${P}ms (attempt ${N+1}/${pZ0})…`), await new Promise((b) => setTimeout(b, P));
                continue
            }
            break
        }
        let L = Error(`LSP request '${E}' failed for server '${A}': ${$?.message??"unknown error"}`);
        throw t(L), L
    }
    async function H(E, z) {
        if (!K()) {
            let $ = Error(`Cannot send notification to LSP server '${A}': server is ${G}`);
            throw t($), $
        }
        try {
            await B.sendNotification(E, z)
        } catch ($) {
            let L = Error(`LSP notification '${E}' failed for server '${A}': ${$.message}`);
            throw t(L), L
        }
    }

    function D(E, z) {
        B.onNotification(E, z)
    }

    function F(E, z) {
        B.onRequest(E, z)
    }
    return {
        name: A,
        config: Q,
        get state() {
            return G
        },
        get startTime() {
            return Z
        },
        get lastError() {
            return Y
        },
        get restartCount() {
            return J
        },
        start: X,
        stop: I,
        restart: W,
        isHealthy: K,
        sendRequest: V,
        sendNotification: H,
        onNotification: D,
        onRequest: F
    }
}
