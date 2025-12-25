async function Vo5(A, Q = !1) {
    let B = Date.now(),
        G = await nC0(A),
        {
            executable: Z
        } = _b();
    if (k(`Checking for native installer update to version ${G}`), !Q && G === {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.VERSION && Up2(G) && zp2(Z)) return k(`Already running version ${G} - no update needed`), n("tengu_native_update_complete", {
        latency_ms: Date.now() - B,
        was_new_install: !1,
        was_force_reinstall: !1,
        was_already_running: !0
    }), {
        success: !0
    };
    if (!Q && JDA(G)) return n("tengu_native_update_skipped_minimum_version", {
        latency_ms: Date.now() - B,
        target_version: G
    }), {
        success: !0
    };
    let Y = !1,
        J;
    {
        let {
            installPath: X
        } = tC0(G);
        if (Q) Eo5(X);
        let I = await Cp2(X, async () => {
            Y = await Ko5(G, Q)
        }, 3);
        if (J = Date.now() - B, !I) {
            let W = _b(),
                K;
            if (As()) {
                let V = uvA(W, X);
                if (hvA(V)) K = X4A(V)?.pid
            }
            return n("tengu_native_update_lock_failed", {
                latency_ms: J,
                lock_holder_pid: K
            }), {
                success: !1,
                lockFailed: !0,
                lockHolderPid: K
            }
        }
    }
    return n("tengu_native_update_complete", {
        latency_ms: J,
        was_new_install: Y,
        was_force_reinstall: Q
    }), k(`Successfully updated to version ${G}`), {
        success: !0
    }
}

