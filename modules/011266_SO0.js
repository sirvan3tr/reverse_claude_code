function SO0({
    error: A,
    setError: Q,
    result: B,
    setResult: G,
    setViewState: Z,
    onInstallComplete: Y,
    targetMarketplace: J,
    targetPlugin: X,
    children: I
}) {
    let [W, K] = oV.useState("marketplace-list"), [V, H] = oV.useState(null), [D, F] = oV.useState(null), [E, z] = oV.useState([]), [$, L] = oV.useState([]), [N, M] = oV.useState(!0), [R, j] = oV.useState(null), [P, b] = oV.useState(0), [S, u] = oV.useState(new Set), [g, s] = oV.useState(new Set), c = ys({
        totalItems: $.length,
        selectedIndex: P
    }), [v, d] = oV.useState(0), [e, QA] = oV.useState(!1), [TA, wA] = oV.useState(null), [zA, SA] = oV.useState(null);
    oV.useEffect(() => {
        async function EA() {
            try {
                let xA = await t3(),
                    {
                        marketplaces: DA,
                        failures: mA
                    } = await oBA(xA),
                    AA = [];
                for (let {
                        name: $A,
                        config: KA,
                        data: CA
                    }
                    of DA)
                    if (CA) {
                        let kA = CA.plugins.filter((fA) => Vz(ha(fA.name, $A))).length;
                        AA.push({
                            name: $A,
                            totalPlugins: CA.plugins.length,
                            installedCount: kA,
                            source: fTA(KA.source)
                        })
                    } AA.sort(($A, KA) => {
                    if ($A.name === "claude-plugin-directory") return -1;
                    if (KA.name === "claude-plugin-directory") return 1;
                    return 0
                }), z(AA);
                let WA = DA.filter(($A) => $A.data !== null).length,
                    qA = OWA(mA, WA);
                if (qA)
                    if (qA.type === "warning") SA(qA.message + ". Showing available marketplaces.");
                    else throw Error(qA.message);
                if (AA.length === 1 && !J && !X) {
                    let $A = AA[0];
                    if ($A) H($A.name), K("plugin-list")
                }
                if (X) {
                    let $A = null,
                        KA = null;
                    for (let [CA] of Object.entries(xA)) {
                        let kA = await W$(CA);
                        if (kA) {
                            let fA = kA.plugins.find((Q1) => Q1.name === X);
                            if (fA) {
                                let Q1 = ha(fA.name, CA);
                                $A = {
                                    entry: fA,
                                    marketplaceName: CA,
                                    pluginId: Q1,
                                    isInstalled: Vz(Q1)
                                }, KA = CA;
                                break
                            }
                        }
                    }
                    if ($A && KA) {
                        let CA = $A.pluginId;
                        if (Vz(CA)) Q(`Plugin '${CA}' is already installed. Use '/plugin' to manage existing plugins.`);
                        else H(KA), F($A), K("plugin-details")
                    } else Q(`Plugin "${X}" not found in any marketplace`)
                } else if (J)
                    if (AA.some((KA) => KA.name === J)) H(J), K("plugin-list");
                    else Q(`Marketplace "${J}" not found`)
            } catch (xA) {
                Q(xA instanceof Error ? xA.message : "Failed to load marketplaces")
            } finally {
                M(!1)
            }
        }
        EA()
    }, [Q, J, X]), oV.useEffect(() => {
        if (!V) return;
        async function EA(xA) {
            M(!0);
            try {
                let DA = await W$(xA);
                if (!DA) throw Error(`Failed to load marketplace: ${xA}`);
                let mA = [];
                for (let AA of DA.plugins) {
                    let WA = ha(AA.name, xA);
                    mA.push({
                        entry: AA,
                        marketplaceName: xA,
                        pluginId: WA,
                        isInstalled: Vz(WA)
                    })
                }
                try {
                    let AA = await aH1();
                    if (j(AA), AA) mA.sort((WA, qA) => {
                        let $A = AA.get(WA.pluginId) ?? 0,
                            KA = AA.get(qA.pluginId) ?? 0;
                        if ($A !== KA) return KA - $A;
                        return WA.entry.name.localeCompare(qA.entry.name)
                    });
                    else mA.sort((WA, qA) => WA.entry.name.localeCompare(qA.entry.name))
                } catch (AA) {
                    k(`Failed to fetch install counts: ${AA instanceof Error?AA.message:String(AA)}`), mA.sort((WA, qA) => WA.entry.name.localeCompare(qA.entry.name))
                }
                L(mA), b(0), u(new Set)
            } catch (DA) {
                Q(DA instanceof Error ? DA.message : "Failed to load plugins")
            } finally {
                M(!1)
            }
        }
        EA(V)
    }, [V, Q]);
    let _A = async () => {
        if (S.size === 0) return;
        let EA = $.filter((AA) => S.has(AA.pluginId));
        s(new Set(EA.map((AA) => AA.pluginId)));
        let xA = 0,
            DA = 0,
            mA = [];
        for (let AA of EA) try {
            if (typeof AA.entry.source !== "string") await Dz(AA.pluginId, AA.entry);
            let qA = {
                ...gB("userSettings")?.enabledPlugins,
                [AA.pluginId]: !0
            };
            nB("userSettings", {
                enabledPlugins: qA
            }), xA++, n("tengu_plugin_installed", {
                plugin_id: AA.pluginId,
                marketplace_name: AA.marketplaceName
            })
        } catch (WA) {
            DA++;
            let qA = WA instanceof Error ? WA.message : String(WA);
            mA.push({
                name: AA.entry.name,
                reason: qA
            }), t(WA instanceof Error ? WA : Error(`Failed to install ${AA.entry.name}: ${WA}`))
        }
        if (s(new Set), u(new Set), sZ(), DA === 0) {
            let AA = `✓ Installed ${xA} plugin${xA!==1?"s":""}. Restart Claude Code to load new plugins.`;
            G(AA)
        } else if (xA === 0) Q(`Failed to install: ${LWA(mA,!0)}`);
        else {
            let AA = `✓ Installed ${xA} of ${xA+DA} plugins. Failed: ${LWA(mA,!1)}. Restart Claude Code to load successfully installed plugins.`;
            G(AA)
        }
        if (xA > 0) {
            if (Y) await Y()
        }
        Z({
            type: "menu"
        })
    }, YA = async (EA, xA = "user") => {
        QA(!0), wA(null);
        let DA = await h51({
            pluginId: EA.pluginId,
            entry: EA.entry,
            marketplaceName: EA.marketplaceName,
            scope: xA
        });
        if (DA.success) {
            if (G(DA.message), Y) await Y();
            Z({
                type: "menu"
            })
        } else QA(!1), wA(DA.error)
    };
    if (oV.useEffect(() => {
            if (A) G(A)
        }, [A, G]), x1((EA, xA) => {
            if (EA === "m" && (W === "marketplace-list" || W === "plugin-list")) {
                Z({
                    type: "manage-marketplaces"
                });
                return
            }
            if (xA.escape) {
                if (W === "plugin-list")
                    if (J) Z({
                        type: "manage-marketplaces",
                        targetMarketplace: J
                    });
                    else K("marketplace-list"), H(null), u(new Set);
                else if (W === "plugin-details") K("plugin-list"), F(null);
                else Z({
                    type: "menu"
                });
                return
            }
            if (W === "marketplace-list") {
                if ((xA.upArrow || EA === "k") && P > 0) b(P - 1);
                else if ((xA.downArrow || EA === "j") && P < E.length - 1) b(P + 1);
                else if (xA.return) {
                    let DA = E[P];
                    if (DA) H(DA.name), K("plugin-list")
                }
            } else if (W === "plugin-list") {
                let DA = $.length;
                if (xA.tab && E.length > 1 && V) {
                    let mA = E.findIndex(($A) => $A.name === V),
                        AA = xA.shift ? -1 : 1,
                        WA = (mA + E.length + AA) % E.length,
                        qA = E[WA];
                    if (qA) H(qA.name), b(0), u(new Set), c.goToPage(0);
                    return
                }
                if ((xA.upArrow || EA === "k") && P > 0) c.handleSelectionChange(P - 1, b);
                else if ((xA.downArrow || EA === "j") && P < DA - 1) c.handleSelectionChange(P + 1, b);
                else if (EA === " ") {
                    if (P < $.length) {
                        let mA = $[P];
                        if (mA && !mA.isInstalled) {
                            let AA = new Set(S);
                            if (AA.has(mA.pluginId)) AA.delete(mA.pluginId);
                            else AA.add(mA.pluginId);
                            u(AA)
                        }
                    }
                } else if (xA.return) {
                    if (P === $.length && S.size > 0) _A();
                    else if (P < $.length) {
                        let mA = $[P];
                        if (mA)
                            if (mA.isInstalled) Z({
                                type: "manage-plugins",
                                targetPlugin: mA.entry.name,
                                targetMarketplace: mA.marketplaceName
                            });
                            else F(mA), K("plugin-details"), d(0), wA(null)
                    }
                } else if (EA === "i" && S.size > 0) _A()
            } else if (W === "plugin-details" && D) {
                let DA = D.entry.homepage,
                    mA = zFA(D),
                    AA = CFA(DA, mA);
                if ((xA.upArrow || EA === "k") && v > 0) d(v - 1);
                else if ((xA.downArrow || EA === "j") && v < AA.length - 1) d(v + 1);
                else if (xA.return) {
                    let WA = AA[v]?.action;
                    if (WA === "install-user") YA(D, "user");
                    else if (WA === "install-project") YA(D, "project");
                    else if (WA === "install-local") YA(D, "local");
                    else if (WA === "homepage" && DA) F5(DA);
                    else if (WA === "github" && mA) F5(`https://github.com/${mA}`);
                    else if (WA === "back") K("plugin-list"), F(null)
                }
            }
        }), N) return G0.createElement(T, {
        flexDirection: "column"
    }, G0.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, I, G0.createElement(C, null, "Loading…")));
    if (A) return G0.createElement(T, {
        flexDirection: "column"
    }, G0.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, I, G0.createElement(C, {
        color: "error"
    }, A)));
    if (W === "marketplace-list") {
        if (E.length === 0) return G0.createElement(T, {
            flexDirection: "column"
        }, G0.createElement(T, {
            flexDirection: "column",
            paddingX: 1,
            borderStyle: "round"
        }, I, G0.createElement(T, {
            marginBottom: 1
        }, G0.createElement(C, {
            bold: !0
        }, "Select marketplace")), G0.createElement(C, null, "No marketplaces configured."), G0.createElement(C, {
            dimColor: !0
        }, "Add a marketplace first using ", "'Add marketplace'", ".")), G0.createElement(T, {
            marginTop: 1,
            paddingLeft: 1
        }, G0.createElement(C, {
            dimColor: !0
        }, "Esc to go back")));
        return G0.createElement(T, {
            flexDirection: "column"
        }, G0.createElement(T, {
            flexDirection: "column",
            paddingX: 1,
            borderStyle: "round"
        }, I, G0.createElement(T, {
            marginBottom: 1
        }, G0.createElement(C, {
            bold: !0
        }, "Select marketplace")), zA && G0.createElement(T, {
            marginBottom: 1,
            flexDirection: "column"
        }, G0.createElement(C, {
            color: "warning"
        }, G1.warning, " ", zA)), E.map((EA, xA) => G0.createElement(T, {
            key: EA.name,
            flexDirection: "column",
            marginBottom: xA < E.length - 1 ? 1 : 0
        }, G0.createElement(T, null, G0.createElement(C, {
            color: P === xA ? "suggestion" : void 0
        }, P === xA ? G1.pointer : " ", " ", EA.name)), G0.createElement(T, {
            marginLeft: 2
        }, G0.createElement(C, {
            dimColor: !0
        }, EA.totalPlugins, " plugin", EA.totalPlugins !== 1 ? "s" : "", " available", EA.installedCount > 0 && ` · ${EA.installedCount} already installed`, EA.source && ` · ${EA.source}`))))), G0.createElement(T, {
            paddingLeft: 1
        }, G0.createElement(C, {
            dimColor: !0,
            italic: !0
        }, "Enter to select · m: manage marketplaces · Esc to go back")))
    }
    if (W === "plugin-details" && D) {
        let EA = D.entry.homepage,
            xA = zFA(D),
            DA = CFA(EA, xA);
        return G0.createElement(T, {
            flexDirection: "column"
        }, G0.createElement(T, {
            flexDirection: "column",
            paddingX: 1,
            borderStyle: "round"
        }, I, G0.createElement(T, {
            marginBottom: 1
        }, G0.createElement(C, {
            bold: !0
        }, "Plugin Details")), G0.createElement(T, {
            flexDirection: "column",
            marginBottom: 1
        }, G0.createElement(C, {
            bold: !0
        }, D.entry.name), D.entry.version && G0.createElement(C, {
            dimColor: !0
        }, "Version: ", D.entry.version), D.entry.description && G0.createElement(T, {
            marginTop: 1
        }, G0.createElement(C, null, D.entry.description)), D.entry.author && G0.createElement(T, {
            marginTop: 1
        }, G0.createElement(C, {
            dimColor: !0
        }, "By:", " ", typeof D.entry.author === "string" ? D.entry.author : D.entry.author.name))), G0.createElement(T, {
            flexDirection: "column",
            marginBottom: 1
        }, G0.createElement(C, {
            bold: !0
        }, "Will install:"), D.entry.commands && G0.createElement(C, {
            dimColor: !0
        }, "• Commands:", " ", Array.isArray(D.entry.commands) ? D.entry.commands.join(", ") : Object.keys(D.entry.commands).join(", ")), D.entry.agents && G0.createElement(C, {
            dimColor: !0
        }, "• Agents:", " ", Array.isArray(D.entry.agents) ? D.entry.agents.join(", ") : Object.keys(D.entry.agents).join(", ")), D.entry.hooks && G0.createElement(C, {
            dimColor: !0
        }, "• Hooks: ", Object.keys(D.entry.hooks).join(", ")), D.entry.mcpServers && G0.createElement(C, {
            dimColor: !0
        }, "• MCP Servers:", " ", Array.isArray(D.entry.mcpServers) ? D.entry.mcpServers.join(", ") : typeof D.entry.mcpServers === "object" ? Object.keys(D.entry.mcpServers).join(", ") : "configured"), !D.entry.commands && !D.entry.agents && !D.entry.hooks && !D.entry.mcpServers && G0.createElement(G0.Fragment, null, typeof D.entry.source === "object" && "source" in D.entry.source && (D.entry.source.source === "github" || D.entry.source.source === "url" || D.entry.source.source === "npm" || D.entry.source.source === "pip") ? G0.createElement(C, {
            dimColor: !0
        }, "• Component summary not available for remote plugin") : G0.createElement(C, {
            dimColor: !0
        }, "• Components will be discovered at installation"))), G0.createElement(T, {
            marginBottom: 1
        }, G0.createElement(C, {
            color: "claude"
        }, G1.warning, " "), G0.createElement(C, {
            dimColor: !0,
            italic: !0
        }, "Make sure you trust a plugin before installing, updating, or using it. Anthropic does not control what MCP servers, files, or other software are included in plugins and cannot verify that they will work as intended or that they won't change. See each plugin's homepage for more information.")), TA && G0.createElement(T, {
            marginBottom: 1
        }, G0.createElement(C, {
            color: "error"
        }, "Error: ", TA)), G0.createElement(T, {
            flexDirection: "column"
        }, DA.map((mA, AA) => G0.createElement(T, {
            key: mA.action
        }, v === AA && G0.createElement(C, null, "> "), v !== AA && G0.createElement(C, null, "  "), G0.createElement(C, {
            bold: v === AA
        }, e && mA.action === "install" ? "Installing…" : mA.label))))), G0.createElement(T, {
            marginTop: 1,
            paddingLeft: 1
        }, G0.createElement(C, {
            dimColor: !0
        }, G0.createElement(C, {
            bold: !0
        }, "Select:"), " Enter", " · ", G0.createElement(C, {
            bold: !0
        }, "Back:"), " Esc")))
    }
    if ($.length === 0) return G0.createElement(T, {
        flexDirection: "column"
    }, G0.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, I, G0.createElement(T, {
        marginBottom: 1
    }, G0.createElement(C, {
        bold: !0
    }, "Install plugins")), G0.createElement(C, {
        dimColor: !0
    }, "No new plugins available to install."), G0.createElement(C, {
        dimColor: !0
    }, "All plugins from this marketplace are already installed.")), G0.createElement(T, {
        marginLeft: 3
    }, G0.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "Esc to go back")));
    let RA = c.getVisibleItems($);
    return G0.createElement(T, {
        flexDirection: "column"
    }, G0.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, I, G0.createElement(T, {
        marginBottom: 1
    }, G0.createElement(C, {
        bold: !0
    }, "Install Plugins"), c.needsPagination && G0.createElement(C, {
        dimColor: !0
    }, " ", "(", c.scrollPosition.current, "/", c.scrollPosition.total, ")")), c.scrollPosition.canScrollUp && G0.createElement(T, null, G0.createElement(C, {
        dimColor: !0
    }, " ", G1.arrowUp, " more above")), RA.map((EA, xA) => {
        let DA = c.toActualIndex(xA),
            mA = P === DA,
            AA = S.has(EA.pluginId),
            WA = g.has(EA.pluginId),
            qA = xA === RA.length - 1;
        return G0.createElement(T, {
            key: EA.pluginId,
            flexDirection: "column",
            marginBottom: qA && !A ? 0 : 1
        }, G0.createElement(T, null, G0.createElement(C, {
            color: mA ? "suggestion" : void 0
        }, mA ? G1.pointer : " ", " "), G0.createElement(C, {
            color: EA.isInstalled ? "success" : void 0
        }, EA.isInstalled ? G1.tick : WA ? G1.ellipsis : AA ? G1.radioOn : G1.radioOff, " ", EA.entry.name, EA.entry.category && G0.createElement(C, {
            dimColor: !0
        }, " [", EA.entry.category, "]"), EA.entry.tags?.includes("community-managed") && G0.createElement(C, {
            dimColor: !0
        }, " [Community Managed]"), EA.isInstalled && G0.createElement(C, {
            dimColor: !0
        }, " (installed)"), R && G0.createElement(C, {
            dimColor: !0
        }, " · ", oH1(R.get(EA.pluginId) ?? 0), " ", "installs"))), EA.entry.description && G0.createElement(T, {
            marginLeft: 4
        }, G0.createElement(C, {
            dimColor: !0
        }, EA.entry.description.length > 60 ? EA.entry.description.substring(0, 57) + "..." : EA.entry.description), EA.entry.version && G0.createElement(C, {
            dimColor: !0
        }, " · v", EA.entry.version)))
    }), c.scrollPosition.canScrollDown && G0.createElement(T, null, G0.createElement(C, {
        dimColor: !0
    }, " ", G1.arrowDown, " more below")), A && G0.createElement(T, {
        marginTop: 1
    }, G0.createElement(C, {
        color: "error"
    }, G1.cross, " ", A))), G0.createElement(wX9, {
        hasSelection: S.size > 0
    }))
}
