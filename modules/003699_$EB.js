function $EB(A) {
    let {
        command: Q,
        needsNetworkRestriction: B,
        httpProxyPort: G,
        socksProxyPort: Z,
        allowUnixSockets: Y,
        allowAllUnixSockets: J,
        allowLocalBinding: X,
        readConfig: I,
        writeConfig: W,
        allowPty: K,
        allowGitConfig: V = !1,
        binShell: H
    } = A, D = I && I.denyOnly.length > 0;
    if (!B && !D && W === void 0) return Q;
    let E = z93(Q),
        z = U93({
            readConfig: I,
            writeConfig: W,
            httpProxyPort: G,
            socksProxyPort: Z,
            needsNetworkRestriction: B,
            allowUnixSockets: Y,
            allowAllUnixSockets: J,
            allowLocalBinding: X,
            allowPty: K,
            allowGitConfig: V,
            logTag: E
        }),
        $ = `export ${yA1(G,Z).join(" ")} && `,
        L = H || "bash",
        N = F93("which", [L], {
            encoding: "utf8"
        });
    if (N.status !== 0) throw Error(`Shell '${L}' not found in PATH`);
    let M = N.stdout.trim(),
        R = EEB.default.quote(["sandbox-exec", "-p", z, M, "-c", $ + Q]);
    return FB(`[Sandbox macOS] Applied restrictions - network: ${!!(G||Z)}, read: ${I?"allowAllExcept"in I?"allowAllExcept":"denyAllExcept":"none"}, write: ${W?"allowAllExcept"in W?"allowAllExcept":"denyAllExcept":"none"}`), R
}

