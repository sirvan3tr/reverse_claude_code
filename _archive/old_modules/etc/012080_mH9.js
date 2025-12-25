async function mH9(A, Q = "user") {
    try {
        console.log(`Installing plugin "${A}"...`);
        let B = await l29(A, Q);
        if (!B.success) throw Error(B.message);
        console.log(`${G1.tick} ${B.message}`), n("tengu_plugin_installed_cli", {
            plugin_id: B.pluginId || A,
            marketplace_name: B.pluginId?.split("@")[1] || "unknown",
            scope: B.scope || Q
        }), process.exit(0)
    } catch (B) {
        xfA(B, `install plugin "${A}"`)
    }
}
