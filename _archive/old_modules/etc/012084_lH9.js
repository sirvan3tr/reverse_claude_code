async function lH9(A, Q) {
    try {
        h9(`Checking for updates for plugin "${A}" at ${Q} scope…
`);
        let B = await g4A(A, Q);
        if (!B.success) throw Error(B.message);
        if (h9(`${G1.tick} ${B.message}
`), !B.alreadyUpToDate) n("tengu_plugin_updated_cli", {
            plugin_id: A,
            old_version: B.oldVersion || "unknown",
            new_version: B.newVersion || "unknown"
        });
        await j8(0)
    } catch (B) {
        xfA(B, `update plugin "${A}"`)
    }
}
