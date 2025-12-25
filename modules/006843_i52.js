function i52() {
    if (k("[LSP MANAGER] initializeLspServerManager() called"), _P !== void 0 && jk !== "failed") {
        k("[LSP MANAGER] Already initialized or initializing, skipping");
        return
    }
    if (jk === "failed") _P = void 0, W71 = void 0;
    _P = b52(), jk = "pending", k("[LSP MANAGER] Created manager instance, state=pending");
    let A = ++I71;
    k(`[LSP MANAGER] Starting async initialization (generation ${A})`), _P.initialize().then(() => {
        if (A === I71) {
            if (jk = "success", k("LSP server manager initialized successfully"), _P) c52(_P)
        }
    }).catch((Q) => {
        if (A === I71) jk = "failed", W71 = Q, _P = void 0, t(Q), k(`Failed to initialize LSP server manager: ${Q instanceof Error?Q.message:String(Q)}`)
    })
}
