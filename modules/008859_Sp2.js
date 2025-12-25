async function Sp2() {
    n("tengu_auto_migrate_to_native_attempt", {});
    try {
        let A = v5()?.autoUpdatesChannel ?? "latest",
            Q = await Tb(A, !0),
            B = [];
        if (Q.latestVersion) {
            n("tengu_auto_migrate_to_native_success", {}), k("✅ Upgraded to native installation. Future sessions will use the native version.");
            let {
                removed: Z,
                errors: Y,
                warnings: J
            } = await pvA(), X = [];
            if (Y.length > 0) Y.forEach((K) => {
                X.push({
                    message: K,
                    userActionRequired: !1,
                    type: "error"
                })
            });
            if (J.length > 0) J.forEach((K) => {
                X.push({
                    message: K,
                    userActionRequired: !1,
                    type: "info"
                })
            });
            if (Z > 0) X.push({
                message: `Cleaned up ${Z} old npm installation(s)`,
                userActionRequired: !1,
                type: "info"
            });
            let I = dvA();
            B = [...await jb(!0), ...I, ...X]
        } else n("tengu_auto_migrate_to_native_partial", {}), k("⚠️ Native installation setup encountered issues but cleanup completed."), B = await jb(!0);
        let G = [];
        if (B.length > 0) {
            let Z = B.filter((Y) => Y.userActionRequired);
            if (Z.length > 0) {
                let Y = ["⚠️  Manual action required after migration to native installer:", ...Z.map((J) => `• ${J.message}`)].join(`
`);
                G.push(Y)
            }
            k("Migration completed with the following notes:"), B.forEach((Y) => {
                k(`  • [${Y.type}] ${Y.message}`)
            })
        }
        return {
            success: !0,
            version: Q.latestVersion,
            notifications: G.length > 0 ? G : void 0
        }
    } catch (A) {
        return n("tengu_auto_migrate_to_native_failure", {
            error: A instanceof Error ? A.message : String(A)
        }), t(A instanceof Error ? A : Error(String(A))), {
            success: !1
        }
    }
}
