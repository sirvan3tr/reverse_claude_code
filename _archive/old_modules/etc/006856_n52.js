async function n52() {
    if (_P === void 0) return;
    try {
        await _P.shutdown(), k("LSP server manager shut down successfully")
    } catch (A) {
        t(A), k(`Failed to shutdown LSP server manager: ${A instanceof Error?A.message:String(A)}`)
    } finally {
        _P = void 0, jk = "not-started", W71 = void 0, I71++
    }
}
