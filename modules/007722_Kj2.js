async function Kj2() {
    try {
        return (await KHA()).length > 0
    } catch (A) {
        return k(`checkHasRemoteEnvironment failed: ${A instanceof Error?A.message:String(A)}`), !1
    }
}
