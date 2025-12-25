function PX9({
    setViewState: A,
    setResult: Q,
    onManageComplete: B,
    targetPlugin: G,
    targetMarketplace: Z,
    action: Y,
    children: J
}) {
    let [X, I] = dW.useState("plugin-list"), [W, K] = dW.useState(null), [V, H] = dW.useState([]), [D, F] = dW.useState([]), [E, z] = dW.useState(!0), [$, L] = dW.useState(0), N = D.some((DA) => DA.pendingEnable !== void 0 || DA.pendingUpdate), M = ys({
        totalItems: D.length + (N ? 1 : 0),
        selectedIndex: $
    }), [R, j] = dW.useState(0), [P, b] = dW.useState(!1), [S, u] = dW.useState(null), [g, s] = dW.useState(null), [c, v] = dW.useState(!1), [d, e] = dW.useState(!1);
    dW.useEffect(() => {
        if (!W) {
            e(!1);
            return
        }
        async function DA() {
            let mA = W.plugin.manifest.mcpServers,
                AA = !1;
            if (mA) AA = typeof mA === "string" && uR(mA) || Array.isArray(mA) && mA.some((WA) => typeof WA === "string" && uR(WA));
            if (!AA) try {
                let WA = vs.join(W.plugin.path, ".."),
                    qA = vs.join(WA, ".claude-plugin", "marketplace.json"),
                    $A = await J6A.readFile(qA, "utf-8"),
                    CA = JSON.parse($A).plugins?.find((kA) => kA.name === W.plugin.name);
                if (CA?.mcpServers) {
                    let kA = CA.mcpServers;
                    AA = typeof kA === "string" && uR(kA) || Array.isArray(kA) && kA.some((fA) => typeof fA === "string" && uR(fA))
                }
            } catch (WA) {
                k(`Failed to read raw marketplace.json: ${WA}`)
            }
            e(AA)
        }
        DA()
    }, [W]), dW.useEffect(() => {
        async function DA() {
            z(!0);
            try {
                let {
                    enabled: mA,
                    disabled: AA
                } = await u7(), WA = [...mA, ...AA], qA = zQ(), $A = {};
                for (let kA of WA) {
                    let fA = kA.source.split("@")[1] || "local";
                    if (!$A[fA]) $A[fA] = [];
                    $A[fA].push(kA)
                }
                let KA = [];
                for (let [kA, fA] of Object.entries($A)) {
                    let Q1 = fA.filter((MA) => {
                            let tA = `${MA.name}@${kA}`;
                            return qA?.enabledPlugins?.[tA] !== !1
                        }).length,
                        W1 = fA.length - Q1;
                    KA.push({
                        name: kA,
                        installedPlugins: fA,
                        enabledCount: Q1,
                        disabledCount: W1
                    })
                }
                KA.sort((kA, fA) => {
                    if (kA.name === "claude-plugin-directory") return -1;
                    if (fA.name === "claude-plugin-directory") return 1;
                    return kA.name.localeCompare(fA.name)
                }), H(KA);
                let CA = [];
                for (let kA of KA)
                    for (let fA of kA.installedPlugins) {
                        let Q1 = `${fA.name}@${kA.name}`,
                            {
                                scope: W1
                            } = ud(Q1);
                        CA.push({
                            plugin: fA,
                            marketplace: kA.name,
                            scope: W1,
                            pendingEnable: void 0,
                            pendingUpdate: !1
                        })
                    }
                F(CA), L(0)
            } finally {
                z(!1)
            }
        }
        DA()
    }, []), dW.useEffect(() => {
        if (G && V.length > 0 && !E) {
            let DA = Z ? V.filter((mA) => mA.name === Z) : V;
            for (let mA of DA) {
                let AA = mA.installedPlugins.find((WA) => WA.name === G);
                if (AA) {
                    let WA = `${AA.name}@${mA.name}`,
                        {
                            scope: qA
                        } = ud(WA),
                        $A = {
                            plugin: AA,
                            marketplace: mA.name,
                            scope: qA,
                            pendingEnable: void 0,
                            pendingUpdate: !1
                        };
                    K($A), I("plugin-details");
                    break
                }
            }
        }
    }, [G, Z, V, E]);
    let QA = () => {
            return D.some((DA) => DA.pendingEnable !== void 0 || DA.pendingUpdate)
        },
        TA = () => {
            let DA = D.filter((WA) => WA.pendingUpdate).length,
                mA = D.filter((WA) => WA.pendingEnable === !0).length,
                AA = D.filter((WA) => WA.pendingEnable === !1).length;
            return {
                updateCount: DA,
                enableCount: mA,
                disableCount: AA
            }
        },
        wA = async () => {
            b(!0), u(null);
            try {
                let DA = 0,
                    mA = 0,
                    AA = 0;
                for (let $A of D) {
                    let KA = `${$A.plugin.name}@${$A.marketplace}`,
                        CA = $A.scope || "user";
                    if ($A.pendingUpdate) {
                        let kA = await g4A(KA, CA);
                        if (kA.success && !kA.alreadyUpToDate) DA++
                    }
                    if ($A.pendingEnable !== void 0 && $s(CA)) {
                        if ($A.pendingEnable) {
                            if (!Vz(KA)) {
                                let fA = await jV(KA);
                                if (fA) {
                                    let {
                                        entry: Q1,
                                        marketplaceInstallLocation: W1
                                    } = fA, MA = DP(Q1.source) ? vs.join(W1, Q1.source) : void 0, tA = md(CA);
                                    await Dz(KA, Q1, CA, tA, MA)
                                }
                            }
                            if ((await h4A(KA, CA)).success) mA++
                        } else if ((await AbA(KA, CA)).success) AA++
                    }
                }
                sZ();
                let WA = [];
                if (DA > 0) WA.push(`Updated ${DA} plugin${DA!==1?"s":""}`);
                if (mA > 0) WA.push(`Enabled ${mA} plugin${mA!==1?"s":""}`);
                if (AA > 0) WA.push(`Disabled ${AA} plugin${AA!==1?"s":""}`);
                let qA = `✓ ${WA.join(", ")}. Restart Claude Code to apply changes.`;
                if (Q(qA), B) await B();
                A({
                    type: "menu"
                })
            } catch (DA) {
                b(!1);
                let mA = DA instanceof Error ? DA.message : String(DA);
                u(`Failed to apply changes: ${mA}`), t(DA instanceof Error ? DA : Error(`Failed to apply plugin changes: ${String(DA)}`))
            }
        }, zA = async (DA) => {
            if (!W) return;
            let mA = W.scope || "user";
            if (!$s(mA) && DA !== "update") {
                u("Managed plugins can only be updated, not enabled, disabled, or uninstalled.");
                return
            }
            b(!0), u(null);
            try {
                let AA = `${W.plugin.name}@${W.marketplace}`,
                    WA = md(mA);
                switch (DA) {
                    case "enable": {
                        if (!$s(mA)) break;
                        if (!Vz(AA)) {
                            let CA = await jV(AA);
                            if (CA) {
                                let {
                                    entry: kA,
                                    marketplaceInstallLocation: fA
                                } = CA, Q1 = DP(kA.source) ? vs.join(fA, kA.source) : void 0;
                                await Dz(AA, kA, mA, WA, Q1)
                            }
                        }
                        let KA = await h4A(AA, mA);
                        if (!KA.success) throw Error(KA.message);
                        break
                    }
                    case "disable": {
                        if (!$s(mA)) break;
                        let KA = await AbA(AA, mA);
                        if (!KA.success) throw Error(KA.message);
                        break
                    }
                    case "uninstall": {
                        if (!$s(mA)) break;
                        let KA = await ekA(AA, mA);
                        if (!KA.success) throw Error(KA.message);
                        break
                    }
                    case "update": {
                        let KA = await g4A(AA, mA);
                        if (!KA.success) throw Error(KA.message);
                        if (KA.alreadyUpToDate) {
                            if (Q(`${W.plugin.name} is already at the latest version (${KA.newVersion}).`), B) await B();
                            A({
                                type: "menu"
                            });
                            return
                        }
                        break
                    }
                }
                sZ();
                let $A = `✓ ${DA==="enable"?"Enabled":DA==="disable"?"Disabled":DA==="update"?"Updated":"Uninstalled"} ${W.plugin.name}. Restart Claude Code to apply changes.`;
                if (Q($A), B) await B();
                A({
                    type: "menu"
                })
            } catch (AA) {
                b(!1);
                let WA = AA instanceof Error ? AA.message : String(AA);
                u(`Failed to ${DA}: ${WA}`), t(AA instanceof Error ? AA : Error(`Failed to ${DA} plugin: ${String(AA)}`))
            }
        }, SA = async (DA) => {
            let mA = DA.scope || "user";
            if (!$s(mA)) {
                u("Managed plugins cannot be uninstalled. They can only be updated.");
                return
            }
            b(!0), u(null);
            try {
                let AA = `${DA.plugin.name}@${DA.marketplace}`,
                    WA = await ekA(AA, mA);
                if (!WA.success) throw Error(WA.message);
                let {
                    enabled: qA,
                    disabled: $A
                } = await u7(), KA = [...qA, ...$A], CA = zQ(), kA = {};
                for (let W1 of KA) {
                    let MA = W1.source.split("@")[1] || "local";
                    if (!kA[MA]) kA[MA] = [];
                    kA[MA].push(W1)
                }
                let fA = [];
                for (let [W1, MA] of Object.entries(kA)) {
                    let tA = MA.filter((_1) => {
                            let H0 = `${_1.name}@${W1}`;
                            return CA?.enabledPlugins?.[H0] !== !1
                        }).length,
                        m1 = MA.length - tA;
                    fA.push({
                        name: W1,
                        installedPlugins: MA,
                        enabledCount: tA,
                        disabledCount: m1
                    })
                }
                fA.sort((W1, MA) => {
                    if (W1.name === "claude-plugin-directory") return -1;
                    if (MA.name === "claude-plugin-directory") return 1;
                    return W1.name.localeCompare(MA.name)
                }), H(fA);
                let Q1 = [];
                for (let W1 of fA)
                    for (let MA of W1.installedPlugins) {
                        let tA = `${MA.name}@${W1.name}`,
                            {
                                scope: m1
                            } = ud(tA);
                        Q1.push({
                            plugin: MA,
                            marketplace: W1.name,
                            scope: m1,
                            pendingEnable: void 0,
                            pendingUpdate: !1
                        })
                    }
                if (F(Q1), $ >= Q1.length) L(Math.max(0, Q1.length - 1));
                Q(`✓ Uninstalled ${DA.plugin.name}. Restart Claude Code to apply changes.`)
            } catch (AA) {
                let WA = AA instanceof Error ? AA.message : String(AA);
                u(`Failed to uninstall: ${WA}`), t(AA instanceof Error ? AA : Error(`Failed to uninstall plugin: ${String(AA)}`))
            } finally {
                b(!1)
            }
        };
    if (x1((DA, mA) => {
            if (mA.escape) {
                if (X === "plugin-details") I("plugin-list"), K(null), u(null);
                else if (X === "configuring") I("plugin-details"), s(null);
                else A({
                    type: "menu"
                });
                return
            }
            if (X === "plugin-list") {
                let AA = QA(),
                    WA = D.length + (AA ? 1 : 0);
                if ((mA.upArrow || DA === "k") && $ > 0) M.handleSelectionChange($ - 1, L);
                else if ((mA.downArrow || DA === "j") && $ < WA - 1) M.handleSelectionChange($ + 1, L);
                else if (DA === " " && $ < D.length) {
                    let qA = [...D],
                        $A = qA[$];
                    if ($A) {
                        let KA = zQ(),
                            CA = `${$A.plugin.name}@${$A.marketplace}`,
                            kA = KA?.enabledPlugins?.[CA] !== !1;
                        if ($A.pendingEnable === void 0) $A.pendingEnable = !kA;
                        else $A.pendingEnable = void 0;
                        F(qA)
                    }
                } else if (DA === "u" && $ < D.length) {
                    let qA = [...D],
                        $A = qA[$];
                    if ($A)(async () => {
                        try {
                            let CA = await xO0($A.plugin.name, $A.marketplace);
                            if (CA) {
                                u(CA);
                                return
                            }
                            $A.pendingUpdate = !$A.pendingUpdate, F(qA)
                        } catch (CA) {
                            u(CA instanceof Error ? CA.message : "Failed to check plugin update availability")
                        }
                    })()
                } else if (mA.delete || mA.backspace) {
                    if ($ < D.length && !P) {
                        let qA = D[$];
                        if (qA) SA(qA)
                    }
                } else if (mA.return) {
                    if ($ === D.length && AA) wA();
                    else if ($ < D.length) {
                        let qA = D[$];
                        if (qA) K(qA), I("plugin-details"), j(0), u(null)
                    }
                }
            } else if (X === "plugin-details" && W) {
                let AA = zQ(),
                    WA = `${W.plugin.name}@${W.marketplace}`,
                    qA = AA?.enabledPlugins?.[WA] !== !1,
                    $A = [];
                if ($A.push({
                        label: qA ? "Disable plugin" : "Enable plugin",
                        action: () => void zA(qA ? "disable" : "enable")
                    }), $A.push({
                        label: W.pendingUpdate ? "Unmark for update" : "Mark for update",
                        action: async () => {
                            try {
                                let KA = await xO0(W.plugin.name, W.marketplace);
                                if (KA) {
                                    u(KA);
                                    return
                                }
                                let CA = [...D],
                                    kA = CA.findIndex((fA) => fA.plugin.name === W.plugin.name && fA.marketplace === W.marketplace);
                                if (kA !== -1) CA[kA].pendingUpdate = !W.pendingUpdate, F(CA), K({
                                    ...W,
                                    pendingUpdate: !W.pendingUpdate
                                })
                            } catch (KA) {
                                u(KA instanceof Error ? KA.message : "Failed to check plugin update availability")
                            }
                        }
                    }), d) $A.push({
                    label: "Configure",
                    action: async () => {
                        v(!0);
                        try {
                            let KA = W.plugin.manifest.mcpServers,
                                CA = null;
                            if (typeof KA === "string" && uR(KA)) CA = KA;
                            else if (Array.isArray(KA)) {
                                for (let Q1 of KA)
                                    if (typeof Q1 === "string" && uR(Q1)) {
                                        CA = Q1;
                                        break
                                    }
                            }
                            if (!CA) {
                                u("No MCPB file found in plugin"), v(!1);
                                return
                            }
                            let kA = `${W.plugin.name}@${W.marketplace}`,
                                fA = await zPA(CA, W.plugin.path, kA, void 0, void 0, !0);
                            if ("status" in fA && fA.status === "needs-config") s(fA), I("configuring");
                            else u("Failed to load MCPB for configuration")
                        } catch (KA) {
                            let CA = KA instanceof Error ? KA.message : String(KA);
                            u(`Failed to load configuration: ${CA}`)
                        } finally {
                            v(!1)
                        }
                    }
                });
                if ($A.push({
                        label: "Update now",
                        action: () => void zA("update")
                    }), $A.push({
                        label: "Uninstall",
                        action: () => void zA("uninstall")
                    }), W.plugin.manifest.homepage) $A.push({
                    label: "Open homepage",
                    action: () => void F5(W.plugin.manifest.homepage)
                });
                if (W.plugin.manifest.repository) $A.push({
                    label: "View on GitHub",
                    action: () => void F5(W.plugin.manifest.repository)
                });
                if ($A.push({
                        label: "Back to plugin list",
                        action: () => {
                            I("plugin-list"), K(null), u(null)
                        }
                    }), (mA.upArrow || DA === "k") && R > 0) j(R - 1);
                else if ((mA.downArrow || DA === "j") && R < $A.length - 1) j(R + 1);
                else if (mA.return && $A[R]) $A[R].action()
            }
        }), E) return $0.createElement(T, {
        flexDirection: "column"
    }, $0.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, J, $0.createElement(C, null, "Loading installed plugins…")));
    if (V.length === 0) return $0.createElement(T, {
        flexDirection: "column"
    }, $0.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, J, $0.createElement(T, {
        marginBottom: 1
    }, $0.createElement(C, {
        bold: !0
    }, "Manage plugins")), $0.createElement(C, null, "No plugins installed.")), $0.createElement(T, {
        marginTop: 1,
        paddingLeft: 1
    }, $0.createElement(C, {
        dimColor: !0
    }, "Esc to go back")));
    if (X === "configuring" && g && W) {
        let AA = function() {
                s(null), I("plugin-details")
            },
            DA = `${W.plugin.name}@${W.marketplace}`;
        async function mA(WA) {
            if (!g || !W) return;
            try {
                let qA = W.plugin.manifest.mcpServers,
                    $A = null;
                if (typeof qA === "string" && uR(qA)) $A = qA;
                else if (Array.isArray(qA)) {
                    for (let KA of qA)
                        if (typeof KA === "string" && uR(KA)) {
                            $A = KA;
                            break
                        }
                }
                if (!$A) {
                    u("No MCPB file found"), I("plugin-details");
                    return
                }
                await zPA($A, W.plugin.path, DA, void 0, WA), u(null), s(null), I("plugin-details"), Q("Configuration saved. Restart Claude Code for changes to take effect.")
            } catch (qA) {
                let $A = qA instanceof Error ? qA.message : String(qA);
                u(`Failed to save configuration: ${$A}`), I("plugin-details")
            }
        }
        return $0.createElement(_X9, {
            pluginName: W.plugin.name,
            serverName: g.manifest.name,
            configSchema: g.configSchema,
            onSave: mA,
            onCancel: AA
        })
    }
    if (X === "plugin-details" && W) {
        let DA = zQ(),
            mA = `${W.plugin.name}@${W.marketplace}`,
            AA = DA?.enabledPlugins?.[mA] !== !1,
            WA = [];
        if (WA.push({
                label: AA ? "Disable plugin" : "Enable plugin",
                action: () => void zA(AA ? "disable" : "enable")
            }), WA.push({
                label: W.pendingUpdate ? "Unmark for update" : "Mark for update",
                action: async () => {
                    try {
                        let qA = await xO0(W.plugin.name, W.marketplace);
                        if (qA) {
                            u(qA);
                            return
                        }
                        let $A = [...D],
                            KA = $A.findIndex((CA) => CA.plugin.name === W.plugin.name && CA.marketplace === W.marketplace);
                        if (KA !== -1) $A[KA].pendingUpdate = !W.pendingUpdate, F($A), K({
                            ...W,
                            pendingUpdate: !W.pendingUpdate
                        })
                    } catch (qA) {
                        u(qA instanceof Error ? qA.message : "Failed to check plugin update availability")
                    }
                }
            }), d) WA.push({
            label: "Configure",
            action: () => {}
        });
        if (WA.push({
                label: "Update now",
                action: () => void zA("update")
            }), WA.push({
                label: "Uninstall",
                action: () => void zA("uninstall")
            }), W.plugin.manifest.homepage) WA.push({
            label: "Open homepage",
            action: () => void F5(W.plugin.manifest.homepage)
        });
        if (W.plugin.manifest.repository) WA.push({
            label: "View on GitHub",
            action: () => void F5(W.plugin.manifest.repository)
        });
        return WA.push({
            label: "Back to plugin list",
            action: () => {
                I("plugin-list"), K(null), u(null)
            }
        }), $0.createElement(T, {
            flexDirection: "column"
        }, $0.createElement(T, {
            flexDirection: "column",
            paddingX: 1,
            borderStyle: "round"
        }, J, $0.createElement(T, {
            marginBottom: 1
        }, $0.createElement(C, {
            bold: !0
        }, W.plugin.name, " @ ", W.marketplace)), $0.createElement(T, {
            marginBottom: 1
        }, $0.createElement(C, {
            dimColor: !0
        }, "Scope: "), $0.createElement(C, null, W.scope || "user")), W.plugin.manifest.version && $0.createElement(T, {
            marginBottom: 1
        }, $0.createElement(C, {
            dimColor: !0
        }, "Version: "), $0.createElement(C, null, W.plugin.manifest.version)), W.plugin.manifest.description && $0.createElement(T, {
            marginBottom: 1
        }, $0.createElement(C, null, W.plugin.manifest.description)), W.plugin.manifest.author && $0.createElement(T, {
            marginBottom: 1
        }, $0.createElement(C, {
            dimColor: !0
        }, "Author: "), $0.createElement(C, null, W.plugin.manifest.author.name)), $0.createElement(T, {
            marginBottom: 1
        }, $0.createElement(C, {
            dimColor: !0
        }, "Status: "), $0.createElement(C, {
            color: AA ? "success" : "warning"
        }, AA ? "Enabled" : "Disabled"), W.pendingUpdate && $0.createElement(C, {
            color: "suggestion"
        }, " · Marked for update")), $0.createElement(kG7, {
            plugin: W.plugin,
            marketplace: W.marketplace
        }), $0.createElement(T, {
            marginTop: 1,
            flexDirection: "column"
        }, WA.map((qA, $A) => {
            let KA = $A === R;
            return $0.createElement(T, {
                key: $A
            }, KA && $0.createElement(C, null, G1.pointer, " "), !KA && $0.createElement(C, null, "  "), $0.createElement(C, {
                bold: KA,
                color: qA.label.includes("Uninstall") ? "error" : qA.label.includes("Update") ? "suggestion" : void 0
            }, qA.label))
        })), P && $0.createElement(T, {
            marginTop: 1
        }, $0.createElement(C, null, "Processing…")), S && $0.createElement(T, {
            marginTop: 1
        }, $0.createElement(C, {
            color: "error"
        }, S))), $0.createElement(T, {
            marginTop: 1,
            paddingLeft: 1
        }, $0.createElement(C, {
            dimColor: !0
        }, $0.createElement(C, {
            bold: !0
        }, "Navigate:"), " ", G1.arrowUp, G1.arrowDown, " • ", $0.createElement(C, {
            bold: !0
        }, "Select:"), " Enter", " • ", $0.createElement(C, {
            bold: !0
        }, "Back:"), " Esc")))
    }
    let _A = QA(),
        {
            updateCount: YA,
            enableCount: RA,
            disableCount: EA
        } = TA(),
        xA = M.getVisibleItems(D);
    return $0.createElement(T, {
        flexDirection: "column"
    }, $0.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, J, $0.createElement(T, {
        marginBottom: 1
    }, $0.createElement(C, {
        bold: !0
    }, "Installed Plugins"), M.needsPagination && $0.createElement(C, {
        dimColor: !0
    }, " ", "(", M.scrollPosition.current, "/", M.scrollPosition.total, ")")), M.scrollPosition.canScrollUp && $0.createElement(T, null, $0.createElement(C, {
        dimColor: !0
    }, " ", G1.arrowUp, " more above")), xA.map((DA, mA) => {
        let AA = M.toActualIndex(mA),
            WA = zQ(),
            qA = `${DA.plugin.name}@${DA.marketplace}`,
            $A = WA?.enabledPlugins?.[qA] !== !1,
            KA = DA.pendingEnable !== void 0 ? DA.pendingEnable : $A,
            CA = AA === $,
            kA = DA.pendingEnable !== void 0 || DA.pendingUpdate,
            fA = mA > 0 ? xA[mA - 1] : null,
            Q1 = !fA || fA.marketplace !== DA.marketplace;
        return $0.createElement(T, {
            key: qA,
            flexDirection: "column"
        }, Q1 && $0.createElement(T, {
            marginTop: mA > 0 ? 1 : 0,
            marginBottom: 0
        }, $0.createElement(C, {
            dimColor: !0,
            bold: !0
        }, DA.marketplace)), $0.createElement(T, null, $0.createElement(C, {
            color: CA ? "suggestion" : void 0
        }, CA ? G1.pointer : " ", " "), $0.createElement(C, {
            color: DA.pendingEnable !== void 0 ? "warning" : KA ? "success" : void 0
        }, KA ? G1.radioOn : G1.radioOff, " "), $0.createElement(C, {
            bold: CA,
            color: DA.pendingUpdate ? "suggestion" : kA ? "warning" : void 0
        }, DA.plugin.name), DA.scope && $0.createElement(C, {
            dimColor: !0
        }, " ", DA.scope), DA.plugin.manifest.version && $0.createElement(C, {
            dimColor: !0
        }, ", v", DA.plugin.manifest.version), DA.pendingUpdate && $0.createElement(C, {
            color: "suggestion"
        }, " · update")))
    }), M.scrollPosition.canScrollDown && $0.createElement(T, null, $0.createElement(C, {
        dimColor: !0
    }, " ", G1.arrowDown, " more below")), _A && $0.createElement(T, {
        marginTop: 1
    }, $ === D.length && $0.createElement(C, null, G1.pointer, " "), $ !== D.length && $0.createElement(C, null, "  "), $0.createElement(C, {
        bold: $ === D.length,
        color: "success"
    }, "Apply changes"), $0.createElement(C, {
        dimColor: !0
    }, " ", YA > 0 && `(update ${YA})`, RA > 0 && ` (enable ${RA})`, EA > 0 && ` (disable ${EA})`))), _A && $0.createElement(T, {
        marginTop: 1,
        paddingLeft: 1
    }, $0.createElement(C, {
        color: "warning"
    }, "Restart to apply changes")), $0.createElement(T, {
        paddingLeft: 3
    }, $0.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "Space: toggle · Enter: details · Delete: uninstall · Esc: back")))
}
