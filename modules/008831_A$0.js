async function A$0() {
    if (await Promise.resolve(), !await gvA()) return;
    let A = jA(),
        Q = _b();
    if (Ob().startsWith("win32")) try {
        let G = Mb(Q.executable);
        if (A.existsSync(G)) {
            let Y = A.readdirStringSync(G).filter((X) => X.startsWith("claude.exe.old.") && X.match(/claude\.exe\.old\.\d+$/)),
                J = 0;
            for (let X of Y) try {
                let I = _W(G, X);
                A.unlinkSync(I), J++
            } catch {}
            if (J > 0) k(`Cleaned up ${J} old Windows executables on startup`)
        }
    } catch (G) {
        k(`Failed to clean up old Windows executables: ${G}`)
    }
    if (A.existsSync(Q.staging)) try {
        let G = A.readdirStringSync(Q.staging),
            Z = Date.now() - 3600000,
            Y = 0;
        for (let J of G) {
            let X = _W(Q.staging, J);
            try {
                if (A.statSync(X).mtime.getTime() < Z) A.rmSync(X, {
                    recursive: !0,
                    force: !0
                }), Y++, k(`Cleaned up old staging directory: ${J}`)
            } catch {}
        }
        if (Y > 0) k(`Cleaned up ${Y} orphaned staging directories`), n("tengu_native_staging_cleanup", {
            cleaned_count: Y
        })
    } catch (G) {
        k(`Failed to clean up staging directories: ${G}`)
    }
    if (A.existsSync(Q.versions)) try {
        let G = A.readdirStringSync(Q.versions),
            Z = Date.now() - 3600000,
            Y = 0;
        for (let J of G)
            if (J.match(/\.tmp\.\d+\.\d+$/)) {
                let X = _W(Q.versions, J);
                try {
                    if (A.statSync(X).mtime.getTime() < Z) A.unlinkSync(X), Y++, k(`Cleaned up orphaned temp install file: ${J}`)
                } catch {}
            } if (Y > 0) k(`Cleaned up ${Y} orphaned temp install files`), n("tengu_native_temp_files_cleanup", {
            cleaned_count: Y
        })
    } catch (G) {
        k(`Failed to clean up temp install files: ${G}`)
    }
    if (!A.existsSync(Q.versions)) return;
    if (As() && A.existsSync(Q.locks)) {
        let G = zW1(Q.locks);
        if (G > 0) k(`Cleaned up ${G} stale version locks`), n("tengu_native_stale_locks_cleanup", {
            cleaned_count: G
        })
    }
    try {
        let G = A.readdirStringSync(Q.versions).filter((V) => {
                let H = _W(Q.versions, V);
                try {
                    let D = A.statSync(H);
                    return D.isFile() && (D.size === 0 || YDA(H))
                } catch {
                    return !1
                }
            }),
            Z = process.execPath,
            Y = Z && Z.includes(Q.versions) ? Rb(Z) : null,
            J = new Set([...Y ? [Y] : []]),
            X = Fo5(Q.executable);
        if (X) J.add(X);
        for (let V of G) {
            let H = Rb(Q.versions, V);
            if (J.has(H)) continue;
            let D = uvA(Q, H),
                F = !1;
            if (As()) F = hvA(D);
            else try {
                F = await $W1.default.check(H, {
                    stale: sC0,
                    lockfilePath: D
                })
            } catch {
                F = !1
            }
            if (F) J.add(H), k(`Protecting locked version from cleanup: ${V}`)
        }
        let I = G.map((V) => {
                let H = Rb(Q.versions, V);
                return {
                    name: V,
                    path: H,
                    mtime: A.statSync(H).mtime
                }
            }).filter((V) => !J.has(V.path)).sort((V, H) => H.mtime.getTime() - V.mtime.getTime()),
            W = I.slice(Jo5);
        if (W.length === 0) return;
        let K = 0;
        for (let V of W) try {
            if (await Cp2(V.path, () => {
                    A.unlinkSync(V.path)
                })) K++;
            else k(`Skipping deletion of ${V.name} - locked by another process`)
        } catch (H) {
            t(Error(`Failed to delete version ${V.name}: ${H}`))
        }
        if (K > 0) n("tengu_native_version_cleanup", {
            deleted_count: K,
            protected_count: J.size,
            retained_count: I.length - K
        })
    } catch (G) {
        t(Error(`Version cleanup failed: ${G}`))
    }
}

