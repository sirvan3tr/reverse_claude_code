function zM0() {
    let A = gB("policySettings");
    if (A?.allowManagedHooksOnly === !0) return A.hooks ?? {};
    return zQ().hooks ?? {}
}

