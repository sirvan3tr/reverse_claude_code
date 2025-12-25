function u52({
    serverName: A,
    files: Q
}) {
    let B = L55();
    k(`LSP Diagnostics: Registering ${Q.length} diagnostic file(s) from ${A} (ID: ${B})`), yPA.set(B, {
        serverName: A,
        files: Q,
        timestamp: Date.now(),
        attachmentSent: !1
    })
}

