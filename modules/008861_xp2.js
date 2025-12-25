function xp2({
    onMigrationComplete: A,
    onChangeIsUpdating: Q,
    onAutoUpdaterResult: B,
    verbose: G
}) {
    let [Z, Y] = MW1.useState("checking"), J = Rd.useRef(!1);
    if (MW1.useEffect(() => {
            async function X() {
                if (J.current) return;
                J.current = !0;
                try {
                    if (!await OW1()) {
                        Y("idle");
                        return
                    }
                    if (G) k("Starting auto-migration from npm to native installation");
                    n("tengu_auto_migrate_to_native_ui_shown", {}), Y("migrating"), Q?.(!0);
                    let W = await Sp2();
                    if (W.success) Y("success"), n("tengu_auto_migrate_to_native_ui_success", {}), B?.({
                        status: "success",
                        version: W.version,
                        notifications: W.notifications
                    }), setTimeout(() => {
                        Y("idle"), Q?.(!1), A?.()
                    }, 5000);
                    else Y("error"), n("tengu_auto_migrate_to_native_ui_error", {}), B?.({
                        status: "install_failed",
                        version: null
                    }), setTimeout(() => {
                        Y("idle"), Q?.(!1)
                    }, 1e4)
                } catch (I) {
                    t(I instanceof Error ? I : Error(String(I))), Y("error"), B?.({
                        status: "install_failed",
                        version: null
                    }), setTimeout(() => {
                        Y("idle"), Q?.(!1)
                    }, 1e4)
                }
            }
            X()
        }, [A, Q, B, G]), Z === "idle" || Z === "checking") return null;
    if (Z === "migrating") return Rd.createElement(C, {
        dimColor: !0
    }, "Migrating to native installation…");
    if (Z === "success") return Rd.createElement(C, {
        color: "success"
    }, G1.tick, " Migrated to native installation");
    if (Z === "error") return Rd.createElement(C, {
        color: "error"
    }, "Migration failed · Run /doctor for details");
    return null
}
