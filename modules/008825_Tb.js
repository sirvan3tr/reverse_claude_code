async function Tb(A, Q = !1, B = !1) {
    if (!Q && !await gvA()) return {
        latestVersion: null,
        wasUpdated: !1
    };
    let G = await nC0(A),
        Z = await Vo5(A, B);
    if (!Z.success) return {
        latestVersion: null,
        wasUpdated: !1,
        lockFailed: Z.lockFailed,
        lockHolderPid: Z.lockHolderPid
    };
    if (G || Z.success) {
        if (b1().installMethod !== "native") d0((J) => ({
            ...J,
            installMethod: "native",
            autoUpdates: !1,
            autoUpdatesProtectedForNative: !0
        })), k('Native installer: Set installMethod to "native" and disabled legacy auto-updater for protection')
    }
    return {
        latestVersion: G,
        wasUpdated: Z.success,
        lockFailed: !1
    }
}

