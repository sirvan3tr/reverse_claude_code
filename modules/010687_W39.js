function W39({
    onClose: A,
    context: Q,
    setTabsHidden: B,
    setIsWarning: G,
    setHideMargin: Z
}) {
    let [Y, J] = A2(), [X, I] = Us.useState(b1()), [W, K] = Us.useState(Dv2()), V = e0.useRef(b1()), [H, D] = Us.useState(v5()), F = e0.useRef(v5()), [E, z] = Us.useState(H?.outputStyle || qD), $ = e0.useRef(E), [L, N] = Us.useState(0), [{
        mainLoopModel: M,
        verbose: R,
        thinkingEnabled: j,
        promptSuggestionEnabled: P
    }, b] = LQ(), [S, u] = Us.useState({}), [g, s] = Us.useState(null), c = b81(Q.options.mcpClients), v = !F0(process.env.CLAUDE_CODE_DISABLE_FILE_CHECKPOINTING), d = IJ0(), e = rDA();
    async function QA(zA) {
        n("tengu_config_model_changed", {
            from_model: M,
            to_model: zA
        }), b((_A) => ({
            ..._A,
            mainLoopModel: zA
        })), u((_A) => {
            let YA = ly(zA);
            if ("model" in _A) {
                let {
                    model: RA,
                    ...EA
                } = _A;
                return {
                    ...EA,
                    model: YA
                }
            }
            return {
                ..._A,
                model: YA
            }
        })
    }

    function TA(zA) {
        d0((SA) => ({
            ...SA,
            verbose: zA
        })), I({
            ...b1(),
            verbose: zA
        }), b((SA) => ({
            ...SA,
            verbose: zA
        })), u((SA) => {
            if ("verbose" in SA) {
                let {
                    verbose: _A,
                    ...YA
                } = SA;
                return YA
            }
            return {
                ...SA,
                verbose: zA
            }
        })
    }
    let wA = [{
        id: "autoCompactEnabled",
        label: "Auto-compact",
        value: X.autoCompactEnabled,
        type: "boolean",
        onChange(zA) {
            d0((SA) => ({
                ...SA,
                autoCompactEnabled: zA
            })), I({
                ...b1(),
                autoCompactEnabled: zA
            }), n("tengu_auto_compact_setting_changed", {
                enabled: zA
            })
        }
    }, {
        id: "spinnerTipsEnabled",
        label: "Show tips",
        value: H?.spinnerTipsEnabled ?? !0,
        type: "boolean",
        onChange(zA) {
            nB("localSettings", {
                spinnerTipsEnabled: zA
            }), D((SA) => ({
                ...SA,
                spinnerTipsEnabled: zA
            })), n("tengu_tips_setting_changed", {
                enabled: zA
            })
        }
    }, {
        id: "thinkingEnabled",
        label: "Thinking mode",
        value: j,
        type: "boolean",
        onChange(zA) {
            b((SA) => ({
                ...SA,
                thinkingEnabled: zA
            })), nB("userSettings", {
                alwaysThinkingEnabled: zA ? void 0 : !1
            }), n("tengu_thinking_toggled", {
                enabled: zA
            })
        }
    }, ...gZ("tengu_prompt_suggestion") ? [{
        id: "promptSuggestionEnabled",
        label: "Prompt suggestions",
        value: P,
        type: "boolean",
        onChange(zA) {
            b((SA) => ({
                ...SA,
                promptSuggestionEnabled: zA
            })), nB("userSettings", {
                promptSuggestionEnabled: zA ? void 0 : !1
            })
        }
    }] : [], ...v ? [{
        id: "fileCheckpointingEnabled",
        label: "Rewind code (checkpoints)",
        value: X.fileCheckpointingEnabled,
        type: "boolean",
        onChange(zA) {
            d0((SA) => ({
                ...SA,
                fileCheckpointingEnabled: zA
            })), I({
                ...b1(),
                fileCheckpointingEnabled: zA
            }), n("tengu_file_history_snapshots_setting_changed", {
                enabled: zA
            })
        }
    }] : [], {
        id: "verbose",
        label: "Verbose output",
        value: R,
        type: "boolean",
        onChange: TA
    }, {
        id: "terminalProgressBarEnabled",
        label: "Terminal progress bar",
        value: X.terminalProgressBarEnabled,
        type: "boolean",
        onChange(zA) {
            d0((SA) => ({
                ...SA,
                terminalProgressBarEnabled: zA
            })), I({
                ...b1(),
                terminalProgressBarEnabled: zA
            }), n("tengu_terminal_progress_bar_setting_changed", {
                enabled: zA
            })
        }
    }, {
        id: "defaultPermissionMode",
        label: "Default permission mode",
        value: H?.permissions?.defaultMode || "default",
        options: (() => {
            let zA = ["default", "plan"],
                SA = ["bypassPermissions"];
            return [...zA, ...CT.filter((_A) => !zA.includes(_A) && !SA.includes(_A))]
        })(),
        type: "enum",
        onChange(zA) {
            let SA = nA1(zA),
                _A = nB("userSettings", {
                    permissions: {
                        ...H?.permissions,
                        defaultMode: SA
                    }
                });
            if (_A.error) {
                t(_A.error);
                return
            }
            D((YA) => ({
                ...YA,
                permissions: {
                    ...YA?.permissions,
                    defaultMode: SA
                }
            })), u((YA) => ({
                ...YA,
                defaultPermissionMode: zA
            })), n("tengu_config_changed", {
                setting: "defaultPermissionMode",
                value: zA
            })
        }
    }, {
        id: "respectGitignore",
        label: "Respect .gitignore in file picker",
        value: X.respectGitignore,
        type: "boolean",
        onChange(zA) {
            d0((SA) => ({
                ...SA,
                respectGitignore: zA
            })), I({
                ...b1(),
                respectGitignore: zA
            }), n("tengu_respect_gitignore_setting_changed", {
                enabled: zA
            })
        }
    }, ...F0(void 0) ? [e ? {
        id: "autoUpdatesChannel",
        label: "Auto-update channel",
        value: "disabled",
        type: "managedEnum",
        onChange() {}
    } : {
        id: "autoUpdatesChannel",
        label: "Auto-update channel",
        value: H?.autoUpdatesChannel ?? "latest",
        type: "managedEnum",
        onChange() {}
    }] : [], {
        id: "theme",
        label: "Theme",
        value: Y,
        type: "managedEnum",
        onChange: J
    }, {
        id: "notifChannel",
        label: "Notifications",
        value: X.preferredNotifChannel,
        options: ["auto", "iterm2", "terminal_bell", "iterm2_with_bell", "kitty", "ghostty", "notifications_disabled"],
        type: "enum",
        onChange(zA) {
            d0((SA) => ({
                ...SA,
                preferredNotifChannel: zA
            })), I({
                ...b1(),
                preferredNotifChannel: zA
            })
        }
    }, {
        id: "outputStyle",
        label: "Output style",
        value: E,
        type: "managedEnum",
        onChange: () => {}
    }, {
        id: "editorMode",
        label: "Editor mode",
        value: X.editorMode === "emacs" ? "normal" : X.editorMode || "normal",
        options: ["normal", "vim"],
        type: "enum",
        onChange(zA) {
            d0((SA) => ({
                ...SA,
                editorMode: zA
            })), I({
                ...b1(),
                editorMode: zA
            }), n("tengu_editor_mode_changed", {
                mode: zA,
                source: "config_panel"
            })
        }
    }, ...[], {
        id: "model",
        label: "Model",
        value: M === null ? "Default (recommended)" : M,
        type: "managedEnum",
        onChange: QA
    }, ...c ? [{
        id: "diffTool",
        label: "Diff tool",
        value: X.diffTool ?? "auto",
        options: ["terminal", "auto"],
        type: "enum",
        onChange(zA) {
            d0((SA) => ({
                ...SA,
                diffTool: zA
            })), I({
                ...b1(),
                diffTool: zA
            }), n("tengu_diff_tool_changed", {
                tool: zA,
                source: "config_panel"
            })
        }
    }] : [], ...!yK() ? [{
        id: "autoConnectIde",
        label: "Auto-connect to IDE (external terminal)",
        value: X.autoConnectIde ?? !1,
        type: "boolean",
        onChange(zA) {
            d0((SA) => ({
                ...SA,
                autoConnectIde: zA
            })), I({
                ...b1(),
                autoConnectIde: zA
            }), n("tengu_auto_connect_ide_changed", {
                enabled: zA,
                source: "config_panel"
            })
        }
    }] : [], ...yK() ? [{
        id: "autoInstallIdeExtension",
        label: "Auto-install IDE extension",
        value: X.autoInstallIdeExtension ?? !0,
        type: "boolean",
        onChange(zA) {
            d0((SA) => ({
                ...SA,
                autoInstallIdeExtension: zA
            })), I({
                ...b1(),
                autoInstallIdeExtension: zA
            }), n("tengu_auto_install_ide_extension_changed", {
                enabled: zA,
                source: "config_panel"
            })
        }
    }] : [], {
        id: "claudeInChromeDefaultEnabled",
        label: "Claude in Chrome enabled by default",
        value: X.claudeInChromeDefaultEnabled ?? !0,
        type: "boolean",
        onChange(zA) {
            d0((SA) => ({
                ...SA,
                claudeInChromeDefaultEnabled: zA
            })), I({
                ...b1(),
                claudeInChromeDefaultEnabled: zA
            }), n("tengu_claude_in_chrome_setting_changed", {
                enabled: zA
            })
        }
    }, ...d ? [{
        id: "showExternalIncludesDialog",
        label: "External CLAUDE.md includes",
        value: (() => {
            if (dG().hasClaudeMdExternalIncludesApproved) return "true";
            else return "false"
        })(),
        type: "managedEnum",
        onChange() {}
    }] : [], ...process.env.ANTHROPIC_API_KEY ? [{
        id: "apiKey",
        label: e0.createElement(C, null, "Use custom API key:", " ", e0.createElement(C, {
            bold: !0
        }, LN(process.env.ANTHROPIC_API_KEY))),
        value: Boolean(process.env.ANTHROPIC_API_KEY && X.customApiKeyResponses?.approved?.includes(LN(process.env.ANTHROPIC_API_KEY))),
        type: "boolean",
        onChange(zA) {
            d0((SA) => {
                let _A = {
                    ...SA
                };
                if (!_A.customApiKeyResponses) _A.customApiKeyResponses = {
                    approved: [],
                    rejected: []
                };
                if (!_A.customApiKeyResponses.approved) _A.customApiKeyResponses = {
                    ..._A.customApiKeyResponses,
                    approved: []
                };
                if (!_A.customApiKeyResponses.rejected) _A.customApiKeyResponses = {
                    ..._A.customApiKeyResponses,
                    rejected: []
                };
                if (process.env.ANTHROPIC_API_KEY) {
                    let YA = LN(process.env.ANTHROPIC_API_KEY);
                    if (zA) _A.customApiKeyResponses = {
                        ..._A.customApiKeyResponses,
                        approved: [...(_A.customApiKeyResponses.approved ?? []).filter((RA) => RA !== YA), YA],
                        rejected: (_A.customApiKeyResponses.rejected ?? []).filter((RA) => RA !== YA)
                    };
                    else _A.customApiKeyResponses = {
                        ..._A.customApiKeyResponses,
                        approved: (_A.customApiKeyResponses.approved ?? []).filter((RA) => RA !== YA),
                        rejected: [...(_A.customApiKeyResponses.rejected ?? []).filter((RA) => RA !== YA), YA]
                    }
                }
                return _A
            }), I(b1())
        }
    }] : []];
    return x1((zA, SA) => {
        if (SA.escape && g === null) {
            let YA = Object.entries(S).map(([xA, DA]) => {
                    return n("tengu_config_changed", {
                        key: xA,
                        value: DA
                    }), `Set ${xA} to ${V1.bold(DA)}`
                }),
                RA = Boolean(process.env.ANTHROPIC_API_KEY && V.current.customApiKeyResponses?.approved?.includes(LN(process.env.ANTHROPIC_API_KEY))),
                EA = Boolean(process.env.ANTHROPIC_API_KEY && X.customApiKeyResponses?.approved?.includes(LN(process.env.ANTHROPIC_API_KEY)));
            if (RA !== EA) YA.push(`${EA?"Enabled":"Disabled"} custom API key`), n("tengu_config_changed", {
                key: "env.ANTHROPIC_API_KEY",
                value: EA
            });
            if (X.theme !== V.current.theme) YA.push(`Set theme to ${V1.bold(X.theme)}`);
            if (X.preferredNotifChannel !== V.current.preferredNotifChannel) YA.push(`Set notifications to ${V1.bold(X.preferredNotifChannel)}`);
            if (E !== $.current) YA.push(`Set output style to ${V1.bold(E)}`);
            if (X.editorMode !== V.current.editorMode) YA.push(`Set editor mode to ${V1.bold(X.editorMode||"emacs")}`);
            if (X.diffTool !== V.current.diffTool) YA.push(`Set diff tool to ${V1.bold(X.diffTool)}`);
            if (X.autoConnectIde !== V.current.autoConnectIde) YA.push(`${X.autoConnectIde?"Enabled":"Disabled"} auto-connect to IDE`);
            if (X.autoInstallIdeExtension !== V.current.autoInstallIdeExtension) YA.push(`${X.autoInstallIdeExtension?"Enabled":"Disabled"} auto-install IDE extension`);
            if (X.autoCompactEnabled !== V.current.autoCompactEnabled) YA.push(`${X.autoCompactEnabled?"Enabled":"Disabled"} auto-compact`);
            if (X.respectGitignore !== V.current.respectGitignore) YA.push(`${X.respectGitignore?"Enabled":"Disabled"} respect .gitignore in file picker`);
            if (X.terminalProgressBarEnabled !== V.current.terminalProgressBarEnabled) YA.push(`${X.terminalProgressBarEnabled?"Enabled":"Disabled"} terminal progress bar`);
            if (H?.autoUpdatesChannel !== F.current?.autoUpdatesChannel) YA.push(`Set auto-update channel to ${V1.bold(H?.autoUpdatesChannel??"latest")}`);
            if (YA.length > 0) A(YA.join(`
`));
            else A("Config dialog dismissed", {
                display: "system"
            });
            return
        }
        if (g !== null) return;

        function _A() {
            let YA = wA[L];
            if (!YA || !YA.onChange) return;
            if (YA.type === "boolean") {
                YA.onChange(!YA.value);
                return
            }
            if (YA.id === "theme" && SA.return) {
                s(0), B(!0), Z(!0);
                return
            }
            if (YA.id === "model" && SA.return) {
                s(1), B(!0);
                return
            }
            if (YA.id === "showExternalIncludesDialog" && SA.return) {
                s(2), B(!0), G(!0);
                return
            }
            if (YA.id === "outputStyle" && SA.return) {
                s(3), B(!0);
                return
            }
            if (YA.id === "autoUpdatesChannel" && SA.return) {
                if ((H?.autoUpdatesChannel ?? "latest") === "latest") s(4), B(!0);
                else nB("userSettings", {
                    autoUpdatesChannel: "latest",
                    minimumVersion: void 0
                }), D((EA) => ({
                    ...EA,
                    autoUpdatesChannel: "latest",
                    minimumVersion: void 0
                })), n("tengu_autoupdate_channel_changed", {
                    channel: "latest"
                });
                return
            }
            if (YA.type === "enum") {
                let EA = (YA.options.indexOf(YA.value) + 1) % YA.options.length;
                YA.onChange(YA.options[EA]);
                return
            }
        }
        if (SA.return || zA === " ") {
            _A();
            return
        }
        if (SA.upArrow || SA.ctrl && zA === "p" || !SA.ctrl && !SA.shift && zA === "k") N((YA) => Math.max(0, YA - 1));
        if (SA.downArrow || SA.ctrl && zA === "n" || !SA.ctrl && !SA.shift && zA === "j") N((YA) => Math.min(wA.length - 1, YA + 1))
    }), e0.createElement(T, {
        flexDirection: "column",
        width: "100%"
    }, g === 0 ? e0.createElement(e0.Fragment, null, e0.createElement(oDA, {
        initialTheme: Y,
        onThemeSelect: (zA) => {
            J(zA), s(null), Z(!1), B(!1)
        },
        onCancel: () => {
            s(null), Z(!1), B(!1)
        },
        hideEscToCancel: !0,
        skipExitHandling: !0
    }), e0.createElement(T, {
        marginLeft: 1
    }, e0.createElement(C, {
        dimColor: !0,
        italic: !0
    }, e0.createElement(uB, null, e0.createElement(M0, {
        shortcut: "Enter",
        action: "select"
    }), e0.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    }))))) : g === 1 ? e0.createElement(e0.Fragment, null, e0.createElement(jDA, {
        initial: M,
        onSelect: (zA) => {
            QA(zA), s(null), B(!1)
        },
        onCancel: () => {
            s(null), B(!1)
        }
    }), e0.createElement(C, {
        dimColor: !0
    }, e0.createElement(uB, null, e0.createElement(M0, {
        shortcut: "Enter",
        action: "confirm"
    }), e0.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    })))) : g === 2 ? e0.createElement(e0.Fragment, null, e0.createElement(JH1, {
        onDone: () => {
            s(null), B(!1), G(!1)
        }
    }), e0.createElement(C, {
        dimColor: !0
    }, e0.createElement(uB, null, e0.createElement(M0, {
        shortcut: "Enter",
        action: "confirm"
    }), e0.createElement(M0, {
        shortcut: "Esc",
        action: "disable external includes"
    })))) : g === 3 ? e0.createElement(e0.Fragment, null, e0.createElement(XH1, {
        initialStyle: E,
        onComplete: (zA) => {
            z(zA ?? qD), s(null), B(!1), nB("localSettings", {
                outputStyle: zA
            }), n("tengu_output_style_changed", {
                style: zA ?? qD,
                source: "config_panel",
                settings_source: "localSettings"
            })
        },
        onCancel: () => {
            s(null), B(!1)
        }
    }), e0.createElement(C, {
        dimColor: !0
    }, e0.createElement(uB, null, e0.createElement(M0, {
        shortcut: "Enter",
        action: "confirm"
    }), e0.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    })))) : g === 4 ? e0.createElement(J39, {
        currentVersion: {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.VERSION,
        onChoice: (zA) => {
            if (s(null), B(!1), zA === "cancel") return;
            let SA = {
                autoUpdatesChannel: "stable"
            };
            if (zA === "stay") SA.minimumVersion = {
                ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.0.76",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2025-12-22T23:56:12Z"
            }.VERSION;
            nB("userSettings", SA), D((_A) => ({
                ..._A,
                ...SA
            })), n("tengu_autoupdate_channel_changed", {
                channel: "stable",
                minimum_version_set: zA === "stay"
            })
        }
    }) : e0.createElement(T, {
        flexDirection: "column",
        marginY: 1,
        gap: 1
    }, e0.createElement(C, null, "Configure Claude Code preferences"), e0.createElement(T, {
        flexDirection: "column"
    }, wA.map((zA, SA) => {
        let _A = SA === L;
        return e0.createElement(T, {
            key: zA.id
        }, e0.createElement(T, {
            width: 44
        }, e0.createElement(C, {
            color: _A ? "suggestion" : void 0
        }, _A ? G1.pointer : " ", " ", zA.label)), e0.createElement(T, {
            key: _A ? "selected" : "unselected"
        }, zA.type === "boolean" ? e0.createElement(C, {
            color: _A ? "suggestion" : void 0
        }, zA.value.toString()) : zA.id === "theme" ? e0.createElement(C, {
            color: _A ? "suggestion" : void 0
        }, (() => {
            return {
                dark: "Dark mode",
                light: "Light mode",
                "dark-daltonized": "Dark mode (colorblind-friendly)",
                "light-daltonized": "Light mode (colorblind-friendly)",
                "dark-ansi": "Dark mode (ANSI colors only)",
                "light-ansi": "Light mode (ANSI colors only)"
            } [zA.value.toString()] || zA.value.toString()
        })()) : zA.id === "notifChannel" ? e0.createElement(C, {
            color: _A ? "suggestion" : void 0
        }, (() => {
            switch (zA.value.toString()) {
                case "auto":
                    return "Auto";
                case "iterm2":
                    return e0.createElement(e0.Fragment, null, "iTerm2 ", e0.createElement(C, {
                        dimColor: !0
                    }, "(OSC 9)"));
                case "terminal_bell":
                    return e0.createElement(e0.Fragment, null, "Terminal Bell ", e0.createElement(C, {
                        dimColor: !0
                    }, "(\\a)"));
                case "kitty":
                    return e0.createElement(e0.Fragment, null, "Kitty ", e0.createElement(C, {
                        dimColor: !0
                    }, "(OSC 99)"));
                case "ghostty":
                    return e0.createElement(e0.Fragment, null, "Ghostty ", e0.createElement(C, {
                        dimColor: !0
                    }, "(OSC 777)"));
                case "iterm2_with_bell":
                    return "iTerm2 w/ Bell";
                case "notifications_disabled":
                    return "Disabled";
                default:
                    return zA.value.toString()
            }
        })()) : zA.id === "defaultPermissionMode" ? e0.createElement(C, {
            color: _A ? "suggestion" : void 0
        }, fg(zA.value)) : zA.id === "autoUpdatesChannel" && e ? e0.createElement(T, {
            flexDirection: "column"
        }, e0.createElement(C, {
            color: _A ? "suggestion" : void 0
        }, "disabled"), e0.createElement(C, {
            dimColor: !0
        }, "(", e, ")")) : e0.createElement(C, {
            color: _A ? "suggestion" : void 0
        }, zA.value.toString())))
    })), e0.createElement(C, {
        dimColor: !0
    }, e0.createElement(uB, null, e0.createElement(M0, {
        shortcut: "Enter/Space",
        action: "change"
    }), e0.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    })))))
}
