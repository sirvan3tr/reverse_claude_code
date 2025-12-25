function wn1(A) {
    let Q = A.permissions || {},
        B = [],
        G = [];
    for (let H of A.sandbox?.network?.allowedDomains || []) B.push(H);
    for (let H of Q.allow || []) {
        let D = vLA(H);
        if (D.toolName === VI && D.ruleContent?.startsWith("domain:")) B.push(D.ruleContent.substring(7))
    }
    for (let H of Q.deny || []) {
        let D = vLA(H);
        if (D.toolName === VI && D.ruleContent?.startsWith("domain:")) G.push(D.ruleContent.substring(7))
    }
    let Z = ["."],
        Y = [],
        J = [],
        X = SN.map((H) => PC(H)).filter((H) => H !== void 0);
    Y.push(...X);
    let I = M8A(),
        W = nQ();
    if (I !== W) Y.push(Un1(I, ".claude", "settings.json")), Y.push(Un1(I, ".claude", "settings.local.json"));
    let K = p43(I, ".git");
    try {
        if (c43(K).isFile()) {
            let F = l43(K, {
                encoding: "utf8"
            }).match(/^gitdir:\s*(.+)$/m);
            if (F?.[1]) {
                let E = F[1].trim(),
                    z = E.indexOf(".git");
                if (z > 0) {
                    let $ = E.substring(0, z - 1);
                    if ($ !== I) Z.push($)
                }
            }
        }
    } catch {}
    for (let H of SN) {
        let D = gB(H);
        if (!D?.permissions) continue;
        for (let F of D.permissions.allow || []) {
            let E = vLA(F);
            if (E.toolName === j3 && E.ruleContent) Z.push($n1(E.ruleContent, H))
        }
        for (let F of D.permissions.deny || []) {
            let E = vLA(F);
            if (E.toolName === j3 && E.ruleContent) Y.push($n1(E.ruleContent, H));
            if (E.toolName === T3 && E.ruleContent) J.push($n1(E.ruleContent, H))
        }
    }
    let V = A.sandbox?.ripgrep ? A.sandbox.ripgrep : (() => {
        let {
            rgPath: H,
            rgArgs: D
        } = _3A();
        return {
            command: H,
            args: D
        }
    })();
    return {
        network: {
            allowedDomains: B,
            deniedDomains: G,
            allowUnixSockets: A.sandbox?.network?.allowUnixSockets,
            allowAllUnixSockets: A.sandbox?.network?.allowAllUnixSockets,
            allowLocalBinding: A.sandbox?.network?.allowLocalBinding,
            httpProxyPort: A.sandbox?.network?.httpProxyPort,
            socksProxyPort: A.sandbox?.network?.socksProxyPort
        },
        filesystem: {
            denyRead: J,
            allowWrite: Z,
            denyWrite: Y
        },
        ignoreViolations: A.sandbox?.ignoreViolations,
        enableWeakerNestedSandbox: A.sandbox?.enableWeakerNestedSandbox,
        ripgrep: V
    }
}

