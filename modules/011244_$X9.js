function $X9({
    setViewState: A,
    error: Q,
    setError: B,
    setResult: G,
    exitState: Z,
    onManageComplete: Y,
    targetMarketplace: J,
    action: X,
    children: I
}) {
    let [W, K] = l$.useState([]), [V, H] = l$.useState(!0), [D, F] = l$.useState(0), [E, z] = l$.useState(!1), [$, L] = l$.useState(null), [N, M] = l$.useState(null), [R, j] = l$.useState(null), [P, b] = l$.useState("list"), [S, u] = l$.useState(null), [g, s] = l$.useState(0), c = l$.useRef(!1);
    l$.useEffect(() => {
        async function _A() {
            try {
                let YA = await t3(),
                    {
                        enabled: RA,
                        disabled: EA
                    } = await u7(),
                    xA = [...RA, ...EA],
                    {
                        marketplaces: DA,
                        failures: mA
                    } = await oBA(YA),
                    AA = [];
                for (let {
                        name: $A,
                        config: KA,
                        data: CA
                    }
                    of DA) {
                    let kA = xA.filter((fA) => fA.source.endsWith(`@${$A}`));
                    AA.push({
                        name: $A,
                        source: fTA(KA.source),
                        lastUpdated: KA.lastUpdated,
                        pluginCount: CA?.plugins.length,
                        installedPlugins: kA,
                        pendingUpdate: !1,
                        pendingRemove: !1,
                        autoUpdate: yTA($A, KA)
                    })
                }
                AA.sort(($A, KA) => {
                    if ($A.name === "claude-plugin-directory") return -1;
                    if (KA.name === "claude-plugin-directory") return 1;
                    return $A.name.localeCompare(KA.name)
                }), K(AA);
                let WA = DA.filter(($A) => $A.data !== null).length,
                    qA = OWA(mA, WA);
                if (qA)
                    if (qA.type === "warning") L(qA.message);
                    else throw Error(qA.message);
                if (J && !c.current && !Q) {
                    c.current = !0;
                    let $A = AA.findIndex((KA) => KA.name === J);
                    if ($A >= 0) {
                        let KA = AA[$A];
                        if (X) {
                            F($A + 1);
                            let CA = [...AA];
                            if (X === "update") CA[$A].pendingUpdate = !0;
                            else if (X === "remove") CA[$A].pendingRemove = !0;
                            K(CA), setTimeout(() => {
                                e(CA)
                            }, 100)
                        } else if (KA) F($A + 1), u(KA), b("details")
                    } else if (B) B(`Marketplace not found: ${J}`)
                }
            } catch (YA) {
                if (B) B(YA instanceof Error ? YA.message : "Failed to load marketplaces");
                L(YA instanceof Error ? YA.message : "Failed to load marketplaces")
            } finally {
                H(!1)
            }
        }
        _A()
    }, [J, X, Q]);
    let v = () => {
            return W.some((_A) => _A.pendingUpdate || _A.pendingRemove)
        },
        d = () => {
            let _A = W.filter((RA) => RA.pendingUpdate).length,
                YA = W.filter((RA) => RA.pendingRemove).length;
            return {
                updateCount: _A,
                removeCount: YA
            }
        },
        e = async (_A) => {
            let YA = _A || W,
                RA = P === "details";
            z(!0), L(null), M(null), j(null);
            try {
                let EA = gB("userSettings"),
                    xA = 0,
                    DA = 0;
                for (let kA of YA) {
                    if (kA.pendingRemove) {
                        if (kA.installedPlugins && kA.installedPlugins.length > 0) {
                            let fA = {
                                ...EA?.enabledPlugins
                            };
                            for (let Q1 of kA.installedPlugins) {
                                let W1 = ha(Q1.name, kA.name);
                                fA[W1] = !1
                            }
                            nB("userSettings", {
                                enabledPlugins: fA
                            })
                        }
                        await M31(kA.name), DA++, n("tengu_marketplace_removed", {
                            marketplace_name: kA.name,
                            plugins_uninstalled: kA.installedPlugins?.length || 0
                        });
                        continue
                    }
                    if (kA.pendingUpdate) await ga(kA.name, (fA) => {
                        j(fA)
                    }), xA++, n("tengu_marketplace_updated", {
                        marketplace_name: kA.name
                    })
                }
                if (sZ(), Y) await Y();
                let mA = await t3(),
                    {
                        enabled: AA,
                        disabled: WA
                    } = await u7(),
                    qA = [...AA, ...WA],
                    {
                        marketplaces: $A
                    } = await oBA(mA),
                    KA = [];
                for (let {
                        name: kA,
                        config: fA,
                        data: Q1
                    }
                    of $A) {
                    let W1 = qA.filter((MA) => MA.source.endsWith(`@${kA}`));
                    KA.push({
                        name: kA,
                        source: fTA(fA.source),
                        lastUpdated: fA.lastUpdated,
                        pluginCount: Q1?.plugins.length,
                        installedPlugins: W1,
                        pendingUpdate: !1,
                        pendingRemove: !1,
                        autoUpdate: yTA(kA, fA)
                    })
                }
                if (KA.sort((kA, fA) => {
                        if (kA.name === "claude-plugin-directory") return -1;
                        if (fA.name === "claude-plugin-directory") return 1;
                        return kA.name.localeCompare(fA.name)
                    }), K(KA), RA && S) {
                    let kA = KA.find((fA) => fA.name === S.name);
                    if (kA) u(kA)
                }
                let CA = [];
                if (xA > 0) CA.push(`Updated ${xA} marketplace${xA>1?"s":""}`);
                if (DA > 0) CA.push(`Removed ${DA} marketplace${DA>1?"s":""}`);
                if (CA.length > 0) {
                    let kA = `${G1.tick} ${CA.join(", ")}`;
                    if (RA) M(kA);
                    else G(kA), setTimeout(() => {
                        A({
                            type: "menu"
                        })
                    }, 2000)
                } else if (!RA) A({
                    type: "menu"
                })
            } catch (EA) {
                let xA = EA instanceof Error ? EA.message : String(EA);
                if (L(xA), B) B(xA)
            } finally {
                z(!1), j(null)
            }
        }, QA = async () => {
            if (!S) return;
            let _A = W.map((YA) => YA.name === S.name ? {
                ...YA,
                pendingRemove: !0
            } : YA);
            K(_A), await e(_A)
        }, TA = (_A) => {
            if (!_A) return [];
            let YA = [{
                label: `Browse plugins (${_A.pluginCount??0})`,
                value: "browse"
            }, {
                label: "Update marketplace",
                secondaryLabel: _A.lastUpdated ? `(last updated ${new Date(_A.lastUpdated).toLocaleDateString()})` : void 0,
                value: "update"
            }];
            if (!xL()) YA.push({
                label: _A.autoUpdate ? "Disable auto-update" : "Enable auto-update",
                value: "toggle-auto-update"
            });
            return YA.push({
                label: "Remove marketplace",
                value: "remove"
            }), YA
        }, wA = async (_A) => {
            let YA = !_A.autoUpdate;
            try {
                await WQ2(_A.name, YA), K((RA) => RA.map((EA) => EA.name === _A.name ? {
                    ...EA,
                    autoUpdate: YA
                } : EA)), u((RA) => RA ? {
                    ...RA,
                    autoUpdate: YA
                } : RA)
            } catch (RA) {
                L(RA instanceof Error ? RA.message : "Failed to update setting")
            }
        };
    if (x1((_A, YA) => {
            if (E) return;
            if (YA.escape) {
                if (P === "details" || P === "confirm-remove") {
                    b("list"), s(0);
                    return
                }
                if (v()) K((RA) => RA.map((EA) => ({
                    ...EA,
                    pendingUpdate: !1,
                    pendingRemove: !1
                }))), F(0);
                else A({
                    type: "menu"
                });
                return
            }
            if (P === "list") {
                let RA = W.length + 1,
                    EA = D - 1;
                if (YA.upArrow || _A === "k") F((xA) => Math.max(0, xA - 1));
                else if (YA.downArrow || _A === "j") F((xA) => Math.min(RA - 1, xA + 1));
                else if (_A === "u" || _A === "U") {
                    if (EA >= 0) K((xA) => xA.map((DA, mA) => mA === EA ? {
                        ...DA,
                        pendingUpdate: !DA.pendingUpdate,
                        pendingRemove: DA.pendingUpdate ? DA.pendingRemove : !1
                    } : DA))
                } else if (_A === "r" || _A === "R") {
                    if (EA >= 0) {
                        let xA = W[EA];
                        if (xA) u(xA), b("confirm-remove")
                    }
                } else if (YA.return)
                    if (D === 0) A({
                        type: "add-marketplace"
                    });
                    else if (v()) e();
                else {
                    let xA = W[EA];
                    if (xA) u(xA), b("details"), s(0)
                }
            } else if (P === "details") {
                let RA = TA(S),
                    EA = RA.length - 1;
                if (YA.upArrow || _A === "k") s((xA) => Math.max(0, xA - 1));
                else if (YA.downArrow || _A === "j") s((xA) => Math.min(EA, xA + 1));
                else if (YA.return && S) {
                    let xA = RA[g];
                    if (xA?.value === "browse") A({
                        type: "browse-marketplace",
                        targetMarketplace: S.name
                    });
                    else if (xA?.value === "update") {
                        let DA = W.map((mA) => mA.name === S.name ? {
                            ...mA,
                            pendingUpdate: !0
                        } : mA);
                        K(DA), e(DA)
                    } else if (xA?.value === "toggle-auto-update") wA(S);
                    else if (xA?.value === "remove") b("confirm-remove")
                }
            } else if (P === "confirm-remove") {
                if (_A === "y" || _A === "Y") QA();
                else if (_A === "n" || _A === "N") b("list"), u(null)
            }
        }), V) return i1.createElement(T, {
        flexDirection: "column"
    }, i1.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, I, i1.createElement(C, null, "Loading marketplaces…")));
    if (W.length === 0) return i1.createElement(T, {
        flexDirection: "column"
    }, i1.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, I, i1.createElement(T, {
        marginBottom: 1
    }, i1.createElement(C, {
        bold: !0
    }, "Manage marketplaces")), i1.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, i1.createElement(C, {
        color: "claude"
    }, G1.pointer, " +"), i1.createElement(C, {
        bold: !0,
        color: "claude"
    }, "Add Marketplace"))), i1.createElement(T, {
        marginLeft: 3
    }, i1.createElement(C, {
        dimColor: !0,
        italic: !0
    }, Z.pending ? i1.createElement(i1.Fragment, null, "Press ", Z.keyName, " again to go back") : i1.createElement(i1.Fragment, null, "Enter to select · Esc to go back"))));
    if (P === "confirm-remove" && S) {
        let _A = S.installedPlugins?.length || 0;
        return i1.createElement(T, {
            flexDirection: "column"
        }, i1.createElement(T, {
            flexDirection: "column",
            paddingX: 1,
            borderStyle: "round"
        }, I, i1.createElement(C, {
            bold: !0,
            color: "warning"
        }, "Remove marketplace ", i1.createElement(C, {
            italic: !0
        }, S.name), "?"), i1.createElement(T, {
            flexDirection: "column"
        }, _A > 0 && i1.createElement(T, {
            marginTop: 1
        }, i1.createElement(C, {
            color: "warning"
        }, "This will also uninstall ", _A, " plugin", _A !== 1 ? "s" : "", " from this marketplace:")), S.installedPlugins && S.installedPlugins.length > 0 && i1.createElement(T, {
            flexDirection: "column",
            marginTop: 1,
            marginLeft: 2
        }, S.installedPlugins.map((YA) => i1.createElement(C, {
            key: YA.name,
            dimColor: !0
        }, "• ", YA.name))), i1.createElement(T, {
            marginTop: 1
        }, i1.createElement(C, null, "Press ", i1.createElement(C, {
            bold: !0
        }, "y"), " to confirm or ", i1.createElement(C, {
            bold: !0
        }, "n"), " to cancel")))))
    }
    if (P === "details" && S) {
        let _A = S.pendingUpdate || E,
            YA = TA(S);
        return i1.createElement(T, {
            flexDirection: "column"
        }, i1.createElement(T, {
            flexDirection: "column",
            paddingX: 1,
            borderStyle: "round"
        }, I, i1.createElement(C, {
            bold: !0
        }, S.name), i1.createElement(C, {
            dimColor: !0
        }, S.source), i1.createElement(T, {
            marginTop: 1
        }, i1.createElement(C, null, S.pluginCount || 0, " available plugin", S.pluginCount !== 1 ? "s" : "")), S.installedPlugins && S.installedPlugins.length > 0 && i1.createElement(T, {
            flexDirection: "column",
            marginTop: 1
        }, i1.createElement(C, {
            bold: !0
        }, "Installed plugins (", S.installedPlugins.length, "):"), i1.createElement(T, {
            flexDirection: "column",
            marginLeft: 1
        }, S.installedPlugins.map((RA) => i1.createElement(T, {
            key: RA.name,
            flexDirection: "row",
            gap: 1
        }, i1.createElement(C, null, G1.bullet), i1.createElement(T, {
            flexDirection: "column"
        }, i1.createElement(C, null, RA.name), i1.createElement(C, {
            dimColor: !0
        }, RA.manifest.description)))))), _A && i1.createElement(T, {
            marginTop: 1,
            flexDirection: "column"
        }, i1.createElement(C, {
            color: "claude"
        }, "Updating marketplace…"), R && i1.createElement(C, {
            dimColor: !0
        }, R)), !_A && N && i1.createElement(T, {
            marginTop: 1
        }, i1.createElement(C, {
            color: "claude"
        }, N)), !_A && $ && i1.createElement(T, {
            marginTop: 1
        }, i1.createElement(C, {
            color: "error"
        }, $)), !_A && i1.createElement(T, {
            flexDirection: "column",
            marginTop: 1
        }, YA.map((RA, EA) => {
            if (!RA) return null;
            let xA = EA === g;
            return i1.createElement(T, {
                key: RA.value
            }, i1.createElement(C, {
                color: xA ? "claude" : void 0
            }, xA ? G1.pointer : " ", " ", RA.label), RA.secondaryLabel && i1.createElement(C, {
                dimColor: !0
            }, " ", RA.secondaryLabel))
        })), !_A && !xL() && S.autoUpdate && i1.createElement(T, {
            marginTop: 1
        }, i1.createElement(C, {
            dimColor: !0
        }, "Auto-update enabled. Claude Code will automatically update this marketplace and its installed plugins."))), i1.createElement(T, {
            marginLeft: 3
        }, i1.createElement(C, {
            dimColor: !0,
            italic: !0
        }, _A ? i1.createElement(i1.Fragment, null, "Please wait…") : i1.createElement(i1.Fragment, null, G1.arrowUp, G1.arrowDown, " · enter to select · Esc to go back"))))
    }
    let {
        updateCount: zA,
        removeCount: SA
    } = d();
    return i1.createElement(T, {
        flexDirection: "column"
    }, i1.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        borderStyle: "round"
    }, I, i1.createElement(T, {
        marginBottom: 1
    }, i1.createElement(C, {
        bold: !0
    }, "Manage marketplaces")), i1.createElement(T, {
        flexDirection: "row",
        gap: 1,
        marginBottom: 1
    }, i1.createElement(C, {
        color: D === 0 ? "claude" : void 0
    }, D === 0 ? G1.pointer : " ", " +"), i1.createElement(C, {
        bold: !0,
        color: D === 0 ? "claude" : void 0
    }, "Add Marketplace")), i1.createElement(T, {
        flexDirection: "column"
    }, W.map((_A, YA) => {
        let RA = YA + 1 === D,
            EA = [];
        if (_A.pendingUpdate) EA.push("UPDATE");
        if (_A.pendingRemove) EA.push("REMOVE");
        return i1.createElement(T, {
            key: _A.name,
            flexDirection: "row",
            gap: 1,
            marginBottom: 1
        }, i1.createElement(C, {
            color: RA ? "claude" : void 0
        }, RA ? G1.pointer : " ", " ", _A.pendingRemove ? G1.cross : G1.bullet), i1.createElement(T, {
            flexDirection: "column",
            flexGrow: 1
        }, i1.createElement(T, {
            flexDirection: "row",
            gap: 1
        }, i1.createElement(C, {
            bold: !0,
            strikethrough: _A.pendingRemove,
            dimColor: _A.pendingRemove
        }, _A.name === "claude-plugins-official" && i1.createElement(C, {
            color: "claude"
        }, "✻ "), _A.name, _A.name === "claude-plugins-official" && i1.createElement(C, {
            color: "claude"
        }, " ✻")), EA.length > 0 && i1.createElement(C, {
            color: "warning"
        }, "[", EA.join(", "), "]")), i1.createElement(C, {
            dimColor: !0
        }, _A.source), i1.createElement(C, {
            dimColor: !0
        }, _A.pluginCount !== void 0 && i1.createElement(i1.Fragment, null, _A.pluginCount, " available"), _A.installedPlugins && _A.installedPlugins.length > 0 && i1.createElement(i1.Fragment, null, " • ", _A.installedPlugins.length, " installed"), _A.lastUpdated && i1.createElement(i1.Fragment, null, " ", "• Updated", " ", new Date(_A.lastUpdated).toLocaleDateString()))))
    })), v() && i1.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, i1.createElement(C, null, i1.createElement(C, {
        bold: !0
    }, "Pending changes:"), " ", i1.createElement(C, {
        dimColor: !0
    }, "Enter to apply")), zA > 0 && i1.createElement(C, null, "• Update ", zA, " marketplace", zA > 1 ? "s" : ""), SA > 0 && i1.createElement(C, {
        color: "warning"
    }, "• Remove ", SA, " marketplace", SA > 1 ? "s" : "")), E && i1.createElement(T, {
        marginTop: 1
    }, i1.createElement(C, {
        color: "claude"
    }, "Processing changes…")), $ && i1.createElement(T, {
        marginTop: 1
    }, i1.createElement(C, {
        color: "error"
    }, $))), i1.createElement(LG7, {
        exitState: Z,
        hasPendingActions: v()
    }))
}

