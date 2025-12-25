function MX9({
    error: A,
    setError: Q,
    result: B,
    setResult: G,
    setViewState: Z,
    onInstallComplete: Y,
    targetPlugin: J,
    children: X
}) {
    let [I, W] = fI.useState("plugin-list"), [K, V] = fI.useState(null), [H, D] = fI.useState([]), [F, E] = fI.useState(!0), [z, $] = fI.useState(null), [L, N] = fI.useState(""), [M, R] = fI.useState(!1), {
        isFocused: j,
        filterFocusSequences: P
    } = Mv(), {
        columns: b
    } = KB(), S = fI.useMemo(() => {
        if (!L) return H;
        let WA = L.toLowerCase();
        return H.filter((qA) => qA.entry.name.toLowerCase().includes(WA) || qA.entry.description?.toLowerCase().includes(WA) || qA.marketplaceName.toLowerCase().includes(WA))
    }, [H, L]), [u, g] = fI.useState(0), [s, c] = fI.useState(new Set), [v, d] = fI.useState(new Set), e = ys({
        totalItems: S.length,
        selectedIndex: u
    });
    fI.useEffect(() => {
        g(0)
    }, [L]);
    let [QA, TA] = fI.useState(0), [wA, zA] = fI.useState(!1), [SA, _A] = fI.useState(null), [YA, RA] = fI.useState(null), [EA, xA] = fI.useState(null);
    fI.useEffect(() => {
        async function WA() {
            try {
                let qA = await t3(),
                    {
                        marketplaces: $A,
                        failures: KA
                    } = await oBA(qA),
                    CA = [];
                for (let {
                        name: MA,
                        data: tA
                    }
                    of $A)
                    if (tA)
                        for (let m1 of tA.plugins) {
                            let _1 = ha(m1.name, MA);
                            CA.push({
                                entry: m1,
                                marketplaceName: MA,
                                pluginId: _1,
                                isInstalled: Vz(_1)
                            })
                        }
                let kA = CA.filter((MA) => !MA.isInstalled);
                try {
                    let MA = await aH1();
                    if ($(MA), MA) kA.sort((tA, m1) => {
                        let _1 = MA.get(tA.pluginId) ?? 0,
                            H0 = MA.get(m1.pluginId) ?? 0;
                        if (_1 !== H0) return H0 - _1;
                        return tA.entry.name.localeCompare(m1.entry.name)
                    });
                    else kA.sort((tA, m1) => tA.entry.name.localeCompare(m1.entry.name))
                } catch (MA) {
                    k(`Failed to fetch install counts: ${MA instanceof Error?MA.message:String(MA)}`), kA.sort((tA, m1) => tA.entry.name.localeCompare(m1.entry.name))
                }
                D(kA);
                let fA = Object.keys(qA).length;
                if (kA.length === 0) {
                    let MA = await BQ2({
                        configuredMarketplaceCount: fA,
                        failedMarketplaceCount: KA.length
                    });
                    xA(MA)
                }
                let Q1 = $A.filter((MA) => MA.data !== null).length,
                    W1 = OWA(KA, Q1);
                if (W1)
                    if (W1.type === "warning") RA(W1.message + ". Showing available plugins.");
                    else throw Error(W1.message);
                if (J) {
                    let MA = CA.find((tA) => tA.entry.name === J);
                    if (MA)
                        if (MA.isInstalled) Q(`Plugin '${MA.pluginId}' is already installed. Use '/plugin' to manage existing plugins.`);
                        else V(MA), W("plugin-details");
                    else Q(`Plugin "${J}" not found in any marketplace`)
                }
            } catch (qA) {
                Q(qA instanceof Error ? qA.message : "Failed to load plugins")
            } finally {
                E(!1)
            }
        }
        WA()
    }, [Q, J]);
    let DA = async () => {
        if (s.size === 0) return;
        let WA = H.filter((CA) => s.has(CA.pluginId));
        d(new Set(WA.map((CA) => CA.pluginId)));
        let qA = 0,
            $A = 0,
            KA = [];
        for (let CA of WA) try {
            let kA;
            if (typeof CA.entry.source === "string" && CA.entry.source.startsWith("./")) {
                let W1 = await jV(CA.pluginId);
                if (W1) kA = SG7(W1.marketplaceInstallLocation, CA.entry.source)
            }
            await Dz(CA.pluginId, CA.entry, "user", void 0, kA);
            let Q1 = {
                ...gB("userSettings")?.enabledPlugins,
                [CA.pluginId]: !0
            };
            nB("userSettings", {
                enabledPlugins: Q1
            }), qA++, n("tengu_plugin_installed", {
                plugin_id: CA.pluginId,
                marketplace_name: CA.marketplaceName
            })
        } catch (kA) {
            $A++;
            let fA = kA instanceof Error ? kA.message : String(kA);
            KA.push({
                name: CA.entry.name,
                reason: fA
            }), t(kA instanceof Error ? kA : Error(`Failed to install ${CA.entry.name}: ${kA}`))
        }
        if (d(new Set), c(new Set), sZ(), $A === 0) {
            let CA = `✓ Installed ${qA} plugin${qA!==1?"s":""}. Restart Claude Code to load new plugins.`;
            G(CA)
        } else if (qA === 0) Q(`Failed to install: ${LWA(KA,!0)}`);
        else {
            let CA = `✓ Installed ${qA} of ${qA+$A} plugins. Failed: ${LWA(KA,!1)}. Restart Claude Code to load successfully installed plugins.`;
            G(CA)
        }
        if (qA > 0) {
            if (Y) await Y()
        }
        Z({
            type: "menu"
        })
    }, mA = async (WA, qA = "user") => {
        zA(!0), _A(null);
        let $A = await h51({
            pluginId: WA.pluginId,
            entry: WA.entry,
            marketplaceName: WA.marketplaceName,
            scope: qA
        });
        if ($A.success) {
            if (G($A.message), Y) await Y();
            Z({
                type: "menu"
            })
        } else zA(!1), _A($A.error)
    };
    if (fI.useEffect(() => {
            if (A) G(A)
        }, [A, G]), x1((WA, qA) => {
            let $A = !qA.ctrl && !qA.meta;
            if (M)
                if (qA.escape)
                    if (L.length > 0) N("");
                    else R(!1);
            else if (qA.return || qA.upArrow || qA.downArrow) R(!1);
            else if (qA.backspace || qA.delete)
                if (L.length === 0) R(!1);
                else N((KA) => KA.slice(0, -1));
            else {
                let KA = P(WA, qA);
                if (KA && $A) N((CA) => CA + KA)
            } else if (WA === "/" && $A) R(!0), N("");
            else if ($A && WA.length > 0 && !/^\s+$/.test(WA) && WA !== "j" && WA !== "k" && WA !== "m" && WA !== "i") {
                let KA = P(WA, qA);
                if (KA) R(!0), N(KA)
            }
        }, {
            isActive: I === "plugin-list" && !F
        }), x1((WA, qA) => {
            if (M) return;
            if (WA === "m" && I === "plugin-list") {
                Z({
                    type: "manage-marketplaces"
                });
                return
            }
            if (qA.escape) {
                if (I === "plugin-details") W("plugin-list"), V(null);
                else Z({
                    type: "menu"
                });
                return
            }
            if (I === "plugin-list") {
                let $A = S.length;
                if ((qA.upArrow || WA === "k") && u === 0) R(!0);
                else if ((qA.upArrow || WA === "k") && u > 0) e.handleSelectionChange(u - 1, g);
                else if ((qA.downArrow || WA === "j") && u < $A - 1) e.handleSelectionChange(u + 1, g);
                else if (WA === " ") {
                    if (u < S.length) {
                        let KA = S[u];
                        if (KA && !KA.isInstalled) {
                            let CA = new Set(s);
                            if (CA.has(KA.pluginId)) CA.delete(KA.pluginId);
                            else CA.add(KA.pluginId);
                            c(CA)
                        }
                    }
                } else if (qA.return) {
                    if (u === S.length && s.size > 0) DA();
                    else if (u < S.length) {
                        let KA = S[u];
                        if (KA)
                            if (KA.isInstalled) Z({
                                type: "manage-plugins",
                                targetPlugin: KA.entry.name,
                                targetMarketplace: KA.marketplaceName
                            });
                            else V(KA), W("plugin-details"), TA(0), _A(null)
                    }
                } else if (WA === "i" && s.size > 0) DA()
            } else if (I === "plugin-details" && K) {
                let $A = K.entry.homepage,
                    KA = zFA(K),
                    CA = CFA($A, KA);
                if ((qA.upArrow || WA === "k") && QA > 0) TA(QA - 1);
                else if ((qA.downArrow || WA === "j") && QA < CA.length - 1) TA(QA + 1);
                else if (qA.return) {
                    let kA = CA[QA]?.action;
                    if (kA === "install-user") mA(K, "user");
                    else if (kA === "install-project") mA(K, "project");
                    else if (kA === "install-local") mA(K, "local");
                    else if (kA === "homepage" && $A) F5($A);
                    else if (kA === "github" && KA) F5(`https://github.com/${KA}`);
                    else if (kA === "back") W("plugin-list"), V(null)
                }
            }
        }), F) return B0.createElement(T, {
        flexDirection: "column"
    }, B0.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, X, B0.createElement(C, null, "Loading…")));
    if (A) return B0.createElement(T, {
        flexDirection: "column"
    }, B0.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, X, B0.createElement(C, {
        color: "error"
    }, A)));
    if (I === "plugin-details" && K) {
        let WA = K.entry.homepage,
            qA = zFA(K),
            $A = CFA(WA, qA);
        return B0.createElement(T, {
            flexDirection: "column"
        }, B0.createElement(T, {
            flexDirection: "column",
            paddingX: 1,
            borderStyle: "round"
        }, X, B0.createElement(T, {
            marginBottom: 1
        }, B0.createElement(C, {
            bold: !0
        }, "Plugin details")), B0.createElement(T, {
            flexDirection: "column",
            marginBottom: 1
        }, B0.createElement(C, {
            bold: !0
        }, K.entry.name), B0.createElement(C, {
            dimColor: !0
        }, "from ", K.marketplaceName), K.entry.version && B0.createElement(C, {
            dimColor: !0
        }, "Version: ", K.entry.version), K.entry.description && B0.createElement(T, {
            marginTop: 1
        }, B0.createElement(C, null, K.entry.description)), K.entry.author && B0.createElement(T, {
            marginTop: 1
        }, B0.createElement(C, {
            dimColor: !0
        }, "By:", " ", typeof K.entry.author === "string" ? K.entry.author : K.entry.author.name))), B0.createElement(T, {
            marginBottom: 1
        }, B0.createElement(C, {
            color: "claude"
        }, G1.warning, " "), B0.createElement(C, {
            dimColor: !0,
            italic: !0
        }, "Make sure you trust a plugin before installing, updating, or using it. Anthropic does not control what MCP servers, files, or other software are included in plugins and cannot verify that they will work as intended or that they won't change. See each plugin's homepage for more information.")), SA && B0.createElement(T, {
            marginBottom: 1
        }, B0.createElement(C, {
            color: "error"
        }, "Error: ", SA)), B0.createElement(T, {
            flexDirection: "column"
        }, $A.map((KA, CA) => B0.createElement(T, {
            key: KA.action
        }, QA === CA && B0.createElement(C, null, "> "), QA !== CA && B0.createElement(C, null, "  "), B0.createElement(C, {
            bold: QA === CA
        }, wA && KA.action.startsWith("install-") ? "Installing…" : KA.label))))), B0.createElement(T, {
            marginTop: 1,
            paddingLeft: 1
        }, B0.createElement(C, {
            dimColor: !0
        }, B0.createElement(C, {
            bold: !0
        }, "Select:"), " Enter", " · ", B0.createElement(C, {
            bold: !0
        }, "Back:"), " Esc")))
    }
    if (H.length === 0) return B0.createElement(T, {
        flexDirection: "column"
    }, B0.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, X, B0.createElement(T, {
        marginBottom: 1
    }, B0.createElement(C, {
        bold: !0
    }, "Discover plugins")), B0.createElement(yG7, {
        reason: EA
    })), B0.createElement(T, {
        marginLeft: 3
    }, B0.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "Esc to go back")));
    let AA = e.getVisibleItems(S);
    return B0.createElement(T, {
        flexDirection: "column"
    }, B0.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, X, B0.createElement(T, null, B0.createElement(C, {
        bold: !0
    }, "Discover plugins"), e.needsPagination && B0.createElement(C, {
        dimColor: !0
    }, " ", "(", e.scrollPosition.current, "/", e.scrollPosition.total, ")")), B0.createElement(T, {
        marginBottom: 1
    }, B0.createElement(nDA, {
        query: L,
        isFocused: M,
        isTerminalFocused: j,
        width: b - 4
    })), YA && B0.createElement(T, {
        marginBottom: 1
    }, B0.createElement(C, {
        color: "warning"
    }, G1.warning, " ", YA)), S.length === 0 && L && B0.createElement(T, {
        marginBottom: 1
    }, B0.createElement(C, {
        dimColor: !0
    }, 'No plugins match "', L, '"')), e.scrollPosition.canScrollUp && B0.createElement(T, null, B0.createElement(C, {
        dimColor: !0
    }, " ", G1.arrowUp, " more above")), AA.map((WA, qA) => {
        let $A = e.toActualIndex(qA),
            KA = u === $A,
            CA = s.has(WA.pluginId),
            kA = v.has(WA.pluginId),
            fA = qA === AA.length - 1;
        return B0.createElement(T, {
            key: `${e.startIndex}-${WA.pluginId}`,
            flexDirection: "column",
            marginBottom: fA && !A ? 0 : 1
        }, B0.createElement(T, null, B0.createElement(C, {
            color: KA && !M ? "suggestion" : void 0
        }, KA && !M ? G1.pointer : " ", " "), B0.createElement(C, null, kA ? G1.ellipsis : CA ? G1.radioOn : G1.radioOff, " ", WA.entry.name, B0.createElement(C, {
            dimColor: !0
        }, " · ", WA.marketplaceName), WA.entry.tags?.includes("community-managed") && B0.createElement(C, {
            dimColor: !0
        }, " [Community Managed]"), z && B0.createElement(C, {
            dimColor: !0
        }, " · ", oH1(z.get(WA.pluginId) ?? 0), " ", "installs"))), WA.entry.description && B0.createElement(T, {
            marginLeft: 4
        }, B0.createElement(C, {
            dimColor: !0
        }, WA.entry.description.length > 60 ? WA.entry.description.substring(0, 57) + "..." : WA.entry.description)))
    }), e.scrollPosition.canScrollDown && B0.createElement(T, null, B0.createElement(C, {
        dimColor: !0
    }, " ", G1.arrowDown, " more below")), A && B0.createElement(T, {
        marginTop: 1
    }, B0.createElement(C, {
        color: "error"
    }, G1.cross, " ", A))), B0.createElement(xG7, {
        hasSelection: s.size > 0
    }))
}

