async function OP5() {
    if (!Zd()) return;
    let A = UL ? JSON.stringify(UL) : null;
    try {
        if (await NV0(), (UL ? JSON.stringify(UL) : null) !== A) k("Remote settings: Changed during background poll"), XT(), TC.notifyChange("policySettings")
    } catch {}
}

