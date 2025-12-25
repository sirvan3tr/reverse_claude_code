function uK7() {
    try {
        let A = gB("policySettings");
        if (A) {
            let Q = hK9(A);
            n("tengu_managed_settings_loaded", {
                keyCount: Q.length,
                keys: Q.join(",")
            })
        }
    } catch {}
}

