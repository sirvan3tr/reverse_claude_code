async function pH9(A, Q) {
    try {
        let B = await h4A(A, Q);
        if (!B.success) throw Error(B.message);
        console.log(`${G1.tick} ${B.message}`), n("tengu_plugin_enabled_cli", {
            plugin_id: B.pluginId || A,
            scope: B.scope
        }), process.exit(0)
    } catch (B) {
        xfA(B, `enable plugin "${A}"`)
    }
}
