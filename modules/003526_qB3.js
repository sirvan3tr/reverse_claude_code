async function qB3(A) {
    let Q = ji1();
    try {
        if (!await cDB()) throw Error("Failed to create backup of iTerm2 preferences, bailing out");
        let {
            code: G
        } = await WQ("defaults", ["write", "com.googlecode.iterm2", "GlobalKeyMap", "-dict-add", "0xd-0x20000-0x24", `<dict>
        <key>Text</key>
        <string>\\n</string>
        <key>Action</key>
        <integer>12</integer>
        <key>Version</key>
        <integer>1</integer>
        <key>Keycode</key>
        <integer>13</integer>
        <key>Modifiers</key>
        <integer>131072</integer>
      </dict>`]);
        if (G !== 0) throw Error("Failed to install iTerm2 Shift+Enter key binding");
        return await WQ("defaults", ["export", "com.googlecode.iterm2", Q]), _i1(), `${sQ("success",A)("Installed iTerm2 Shift+Enter key binding")}${A9}${V1.dim("See iTerm2 → Settings → Keys")}${A9}`
    } catch (B) {
        t(B instanceof Error ? B : Error(String(B)));
        let G = b1().iterm2BackupPath,
            Z = !1;
        if (G && jA().existsSync(G)) try {
            await WQ("defaults", ["import", "com.googlecode.iterm2", G]), Z = !0, _i1()
        } catch (Y) {
            t(Error(`Failed to restore from backup: ${String(Y)}`))
        }
        throw Error(`Failed to install iTerm2 Shift+Enter key binding. ${Z?"Your settings have been restored from backup.":G&&jA().existsSync(G)?`Restoring from backup failed, try manually with: defaults import com.googlecode.iterm2 ${G}`:"No backup was available to restore from."}`)
    }
}

