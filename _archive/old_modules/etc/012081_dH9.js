async function dH9(A, Q = "user") {
    try {
        let B = await ekA(A, Q);
        if (!B.success) throw Error(B.message);
        console.log(`${G1.tick} ${B.message}`), n("tengu_plugin_uninstalled_cli", {
            plugin_id: B.pluginId || A,
            scope: B.scope || Q
        }), process.exit(0)
    } catch (B) {
        xfA(B, `uninstall plugin "${A}"`)
    }
}
