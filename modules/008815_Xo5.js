function Xo5(A, Q) {
    let B = jA();
    try {
        let G = _W(A, "node_modules", "@anthropic-ai"),
            Y = B.readdirStringSync(G).find((X) => X.startsWith("claude-cli-native-"));
        if (!Y) throw n("tengu_native_install_package_failure", {
            stage_find_package: !0,
            error_package_not_found: !0
        }), Error("Could not find platform-specific native package");
        let J = _W(G, Y, "cli");
        if (!B.existsSync(J)) throw n("tengu_native_install_package_failure", {
            stage_binary_exists: !0,
            error_binary_not_found: !0
        }), Error(`Native binary not found at ${J}`);
        $p2(J, Q), B.rmSync(A, {
            recursive: !0,
            force: !0
        }), n("tengu_native_install_package_success", {})
    } catch (G) {
        let Z = G instanceof Error ? G.message : String(G);
        if (!Z.includes("Could not find platform-specific") && !Z.includes("Native binary not found")) n("tengu_native_install_package_failure", {
            stage_atomic_move: !0,
            error_move_failed: !0
        });
        throw t(G instanceof Error ? G : Error(Z)), G
    }
}

