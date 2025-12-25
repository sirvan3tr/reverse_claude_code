async function YA9() {
    let A = b1();
    if (!n07(A)) {
        let Q = A.officialMarketplaceAutoInstallFailReason ?? "already_attempted";
        return k(`Official marketplace auto-install skipped: ${Q}`), {
            installed: !1,
            skipped: !0,
            reason: Q
        }
    }
    try {
        if ((await t3())[k4A]) return k(`Official marketplace '${k4A}' already installed, skipping`), d0((Z) => ({
            ...Z,
            officialMarketplaceAutoInstallAttempted: !0,
            officialMarketplaceAutoInstalled: !0
        })), {
            installed: !1,
            skipped: !0,
            reason: "already_installed"
        };
        if (!rBA(fw0)) return k("Official marketplace blocked by enterprise policy, skipping"), d0((Z) => ({
            ...Z,
            officialMarketplaceAutoInstallAttempted: !0,
            officialMarketplaceAutoInstalled: !1,
            officialMarketplaceAutoInstallFailReason: "policy_blocked"
        })), n("tengu_official_marketplace_auto_install", {
            installed: !1,
            skipped: !0,
            policy_blocked: !0
        }), {
            installed: !1,
            skipped: !0,
            reason: "policy_blocked"
        };
        if (!await N31()) {
            k("Git not available, skipping official marketplace auto-install");
            let Z = (A.officialMarketplaceAutoInstallRetryCount || 0) + 1,
                Y = Date.now(),
                J = ZA9(Z),
                X = Y + J,
                I = !1;
            try {
                d0((W) => ({
                    ...W,
                    officialMarketplaceAutoInstallAttempted: !0,
                    officialMarketplaceAutoInstalled: !1,
                    officialMarketplaceAutoInstallFailReason: "git_unavailable",
                    officialMarketplaceAutoInstallRetryCount: Z,
                    officialMarketplaceAutoInstallLastAttemptTime: Y,
                    officialMarketplaceAutoInstallNextRetryTime: X
                }))
            } catch (W) {
                I = !0;
                let K = W instanceof Error ? W : Error(`Failed to save marketplace auto-install git_unavailable state: ${W}`);
                t(K), k(`Failed to save marketplace auto-install git_unavailable state: ${W}`, {
                    level: "error"
                })
            }
            return n("tengu_official_marketplace_auto_install", {
                installed: !1,
                skipped: !0,
                git_unavailable: !0,
                retry_count: Z
            }), {
                installed: !1,
                skipped: !0,
                reason: "git_unavailable",
                configSaveFailed: I
            }
        }
        k("Attempting to auto-install official marketplace"), await FP(fw0), k("Successfully auto-installed official marketplace");
        let G = A.officialMarketplaceAutoInstallRetryCount || 0;
        return d0((Z) => ({
            ...Z,
            officialMarketplaceAutoInstallAttempted: !0,
            officialMarketplaceAutoInstalled: !0,
            officialMarketplaceAutoInstallFailReason: void 0,
            officialMarketplaceAutoInstallRetryCount: void 0,
            officialMarketplaceAutoInstallLastAttemptTime: void 0,
            officialMarketplaceAutoInstallNextRetryTime: void 0
        })), n("tengu_official_marketplace_auto_install", {
            installed: !0,
            skipped: !1,
            retry_count: G
        }), {
            installed: !0,
            skipped: !1
        }
    } catch (Q) {
        let B = Q instanceof Error ? Q.message : String(Q);
        k(`Failed to auto-install official marketplace: ${B}`, {
            level: "error"
        }), t(Q instanceof Error ? Q : Error(`Official marketplace auto-install failed: ${B}`));
        let G = (A.officialMarketplaceAutoInstallRetryCount || 0) + 1,
            Z = Date.now(),
            Y = ZA9(G),
            J = Z + Y,
            X = !1;
        try {
            d0((I) => ({
                ...I,
                officialMarketplaceAutoInstallAttempted: !0,
                officialMarketplaceAutoInstalled: !1,
                officialMarketplaceAutoInstallFailReason: "unknown",
                officialMarketplaceAutoInstallRetryCount: G,
                officialMarketplaceAutoInstallLastAttemptTime: Z,
                officialMarketplaceAutoInstallNextRetryTime: J
            }))
        } catch (I) {
            X = !0;
            let W = I instanceof Error ? I : Error(`Failed to save marketplace auto-install failure state: ${I}`);
            t(W), k(`Failed to save marketplace auto-install failure state: ${I}`, {
                level: "error"
            })
        }
        return n("tengu_official_marketplace_auto_install", {
            installed: !1,
            skipped: !0,
            failed: !0,
            retry_count: G
        }), {
            installed: !1,
            skipped: !0,
            reason: "unknown",
            configSaveFailed: X
        }
    }
}
