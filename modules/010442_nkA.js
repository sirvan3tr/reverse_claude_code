function nkA(A) {
    let Q = A;
    if (A.mode === "bypassPermissions") Q = WW(A, {
        type: "setMode",
        mode: "default",
        destination: "session"
    });
    return {
        ...Q,
        isBypassPermissionsModeAvailable: !1
    }
}
