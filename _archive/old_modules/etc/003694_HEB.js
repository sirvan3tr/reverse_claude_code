async function HEB(A) {
    let {
        command: Q,
        needsNetworkRestriction: B,
        httpSocketPath: G,
        socksSocketPath: Z,
        httpProxyPort: Y,
        socksProxyPort: J,
        readConfig: X,
        writeConfig: I,
        enableWeakerNestedSandbox: W,
        allowAllUnixSockets: K,
        binShell: V,
        ripgrepConfig: H = {
            command: "rg"
        },
        mandatoryDenySearchDepth: D = Yn1,
        allowGitConfig: F = !1,
        abortSignal: E
    } = A, z = X && X.denyOnly.length > 0, $ = I !== void 0;
    if (!B && !z && !$) return Q;
    let L = ["--new-session", "--die-with-parent"],
        N = void 0;
    try {
        if (!K)
            if (N = ZEB() ?? void 0, !N) FB("[Sandbox Linux] Seccomp filter not available (missing binaries). Continuing without Unix socket blocking - sandbox will still provide filesystem and network isolation but Unix sockets will be allowed.", {
                level: "warn"
            });
            else {
                if (!N.includes("/vendor/seccomp/")) Zn1.add(N), K93();
                FB("[Sandbox Linux] Generated seccomp BPF filter for Unix socket blocking")
            }
        else if (K) FB("[Sandbox Linux] Skipping seccomp filter - allowAllUnixSockets is enabled");
        if (B) {
            if (L.push("--unshare-net"), G && Z) {
                if (!KT.existsSync(G)) throw Error(`Linux HTTP bridge socket does not exist: ${G}. The bridge process may have died. Try reinitializing the sandbox.`);
                if (!KT.existsSync(Z)) throw Error(`Linux SOCKS bridge socket does not exist: ${Z}. The bridge process may have died. Try reinitializing the sandbox.`);
                L.push("--bind", G, G), L.push("--bind", Z, Z);
                let u = yA1(3128, 1080);
                if (L.push(...u.flatMap((g) => {
                        let s = g.indexOf("="),
                            c = g.slice(0, s),
                            v = g.slice(s + 1);
                        return ["--setenv", c, v]
                    })), Y !== void 0) L.push("--setenv", "CLAUDE_CODE_HOST_HTTP_PROXY_PORT", String(Y));
                if (J !== void 0) L.push("--setenv", "CLAUDE_CODE_HOST_SOCKS_PROXY_PORT", String(J))
            }
        }
        let M = await H93(X, I, H, D, F, E);
        if (L.push(...M), L.push("--dev", "/dev"), L.push("--unshare-pid"), !W) L.push("--proc", "/proc");
        let R = V || "bash",
            j = Gn1("which", [R], {
                encoding: "utf8"
            });
        if (j.status !== 0) throw Error(`Shell '${R}' not found in PATH`);
        let P = j.stdout.trim();
        if (L.push("--", P, "-c"), B && G && Z) {
            let u = V93(G, Z, Q, N, P);
            L.push(u)
        } else if (N) {
            let u = kA1();
            if (!u) throw Error("apply-seccomp binary not found. This should have been caught earlier. Ensure vendor/seccomp/{x64,arm64}/apply-seccomp binaries are included in the package.");
            let g = E0A.default.quote([u, N, P, "-c", Q]);
            L.push(g)
        } else L.push(Q);
        let b = E0A.default.quote(["bwrap", ...L]),
            S = [];
        if (B) S.push("network");
        if (z || $) S.push("filesystem");
        if (N) S.push("seccomp(unix-block)");
        return FB(`[Sandbox Linux] Wrapped command with bwrap (${S.join(", ")} restrictions)`), b
    } catch (M) {
        if (N && !N.includes("/vendor/seccomp/")) {
            Zn1.delete(N);
            try {
                Bn1(N)
            } catch (R) {
                FB(`[Sandbox Linux] Failed to clean up seccomp filter on error: ${R}`, {
                    level: "error"
                })
            }
        }
        throw M
    }
}
