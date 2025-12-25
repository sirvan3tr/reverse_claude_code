async function NB3(A) {
    try {
        if (!await pDB()) throw Error("Failed to create backup of Terminal.app preferences, bailing out");
        let {
            stdout: B,
            code: G
        } = await WQ("defaults", ["read", "com.apple.Terminal", "Default Window Settings"]);
        if (G !== 0 || !B.trim()) throw Error("Failed to read default Terminal.app profile");
        let {
            stdout: Z,
            code: Y
        } = await WQ("defaults", ["read", "com.apple.Terminal", "Startup Window Settings"]);
        if (Y !== 0 || !Z.trim()) throw Error("Failed to read startup Terminal.app profile");
        let J = !1,
            X = B.trim(),
            I = await iDB(X),
            W = await nDB(X);
        if (I || W) J = !0;
        let K = Z.trim();
        if (K !== X) {
            let V = await iDB(K),
                H = await nDB(K);
            if (V || H) J = !0
        }
        if (!J) throw Error("Failed to enable Option as Meta key or disable audio bell for any Terminal.app profile");
        return await WQ("killall", ["cfprefsd"]), zLA(), `${sQ("success",A)("Configured Terminal.app settings:")}${A9}${sQ("success",A)('- Enabled "Use Option as Meta key"')}${A9}${sQ("success",A)("- Switched to visual bell")}${A9}${V1.dim("Option+Enter will now enter a newline.")}${A9}${V1.dim("You must restart Terminal.app for changes to take effect.",A)}${A9}`
    } catch (Q) {
        t(Q instanceof Error ? Q : Error(String(Q)));
        let B = await ZA1(),
            G = "Failed to enable Option as Meta key for Terminal.app.";
        if (B.status === "restored") throw Error(`${G} Your settings have been restored from backup.`);
        else if (B.status === "failed") throw Error(`${G} Restoring from backup failed, try manually with: defaults import com.apple.Terminal ${B.backupPath}`);
        else throw Error(`${G} No backup was available to restore from.`)
    }
}
