async function Z99(A) {
    if (k("performStartupChecks called"), !uZ(!0)) {
        k("Trust not accepted for current directory - skipping plugin installations");
        return
    }
    try {
        k("Starting background plugin installations"), await OV1(A)
    } catch (Q) {
        k(`Error initiating background plugin installations: ${Q}`)
    }
}
