function Io5(A, Q) {
    let B = jA();
    try {
        let G = Ob(),
            Z = fvA(G),
            Y = _W(A, Z);
        if (!B.existsSync(Y)) throw n("tengu_native_install_binary_failure", {
            stage_binary_exists: !0,
            error_binary_not_found: !0
        }), Error(`Staged binary not found at ${Y}`);
        $p2(Y, Q), B.rmSync(A, {
            recursive: !0,
            force: !0
        }), n("tengu_native_install_binary_success", {})
    } catch (G) {
        let Z = G instanceof Error ? G.message : String(G);
        if (!Z.includes("Staged binary not found")) n("tengu_native_install_binary_failure", {
            stage_atomic_move: !0,
            error_move_failed: !0
        });
        throw t(G instanceof Error ? G : Error(Z)), G
    }
}

