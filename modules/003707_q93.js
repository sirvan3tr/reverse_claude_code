function q93() {
    if (qEB) return;
    let A = () => Wn1().catch((Q) => {
        FB(`Cleanup failed in registerCleanup ${Q}`, {
            level: "error"
        })
    });
    process.once("exit", A), process.once("SIGINT", A), process.once("SIGTERM", A), qEB = !0
}

