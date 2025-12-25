async function S93(A, Q, B, G) {
    let Z = uM(),
        Y = B?.filesystem?.allowWrite ?? E8?.filesystem.allowWrite ?? [],
        J = {
            allowOnly: [...LLA(), ...Y],
            denyWithinAllow: B?.filesystem?.denyWrite ?? E8?.filesystem.denyWrite ?? []
        },
        X = {
            denyOnly: B?.filesystem?.denyRead ?? E8?.filesystem.denyRead ?? []
        },
        I = B?.network?.allowedDomains !== void 0 || E8?.network?.allowedDomains !== void 0,
        W = B?.network?.allowedDomains ?? E8?.network.allowedDomains ?? [],
        K = I,
        V = W.length > 0;
    if (V) await bEB();
    let H = B?.allowPty ?? E8?.allowPty;
    switch (Z) {
        case "macos":
            return $EB({
                command: A,
                needsNetworkRestriction: K,
                httpProxyPort: V ? xEB() : void 0,
                socksProxyPort: V ? yEB() : void 0,
                readConfig: X,
                writeConfig: J,
                allowUnixSockets: jEB(),
                allowAllUnixSockets: LEB(),
                allowLocalBinding: TEB(),
                ignoreViolations: PEB(),
                allowPty: H,
                allowGitConfig: OEB(),
                binShell: Q
            });
        case "linux":
            return HEB({
                command: A,
                needsNetworkRestriction: K,
                httpSocketPath: V ? vEB() : void 0,
                socksSocketPath: V ? kEB() : void 0,
                httpProxyPort: V ? mM?.httpProxyPort : void 0,
                socksProxyPort: V ? mM?.socksProxyPort : void 0,
                readConfig: X,
                writeConfig: J,
                enableWeakerNestedSandbox: SEB(),
                allowAllUnixSockets: LEB(),
                binShell: Q,
                ripgrepConfig: T93(),
                mandatoryDenySearchDepth: P93(),
                allowGitConfig: OEB(),
                abortSignal: G
            });
        default:
            throw Error(`Sandbox configuration is not supported on platform: ${Z}`)
    }
}

