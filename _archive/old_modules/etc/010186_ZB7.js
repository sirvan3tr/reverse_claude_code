async function ZB7(A, Q) {
    let B = !1;
    for (let {
            scope: G
        }
        of Q) try {
        let Z = await g4A(A, G);
        if (Z.success && !Z.alreadyUpToDate) B = !0, k(`Plugin autoupdate: updated ${A} from ${Z.oldVersion} to ${Z.newVersion}`);
        else if (!Z.alreadyUpToDate) k(`Plugin autoupdate: failed to update ${A}: ${Z.message}`, {
            level: "warn"
        })
    } catch (Z) {
        k(`Plugin autoupdate: error updating ${A}: ${Z instanceof Error?Z.message:String(Z)}`, {
            level: "warn"
        })
    }
    return B ? A : null
}
