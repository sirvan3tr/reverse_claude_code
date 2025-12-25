function qD9() {
    let A = b1();
    if (A.autoUpdates !== !1 || A.autoUpdatesProtectedForNative === !0) return;
    try {
        let Q = gB("userSettings") || {};
        nB("userSettings", {
            ...Q,
            env: {
                ...Q.env,
                DISABLE_AUTOUPDATER: "1"
            }
        }), n("tengu_migrate_autoupdates_to_settings", {
            was_user_preference: !0,
            already_had_env_var: !!Q.env?.DISABLE_AUTOUPDATER
        }), process.env.DISABLE_AUTOUPDATER = "1", d0((B) => {
            let {
                autoUpdates: G,
                autoUpdatesProtectedForNative: Z,
                ...Y
            } = B;
            return Y
        })
    } catch (Q) {
        t(Error(`Failed to migrate auto-updates: ${Q}`)), n("tengu_migrate_autoupdates_error", {
            has_error: !0
        })
    }
}
