var gw0 = O(() => {
    m6();
    FQ();
    NK();
    Pw();
    SX();
    J9();
    dYA();
    n5();
    PX();
    G3();
    Sg();
    DB();
    hw0();
    C8();
    bw();
    Q0();
    s1A();
    IL();
    RDA();
    e07 = [{
        id: "new-user-warmup",
        content: async () => "Start with small features or bug fixes, tell Claude to propose a plan, and verify its suggested edits",
        cooldownSessions: 3,
        async isRelevant() {
            return b1().numStartups < 10
        }
    }, {
        id: "plan-mode-for-complex-tasks",
        content: async () => `Use Plan Mode to prepare for a complex request before making changes. Press ${jC.displayText} twice to enable.`,
        cooldownSessions: 5,
        isRelevant: async () => {
            let A = b1();
            return (A.lastPlanModeUse ? (Date.now() - A.lastPlanModeUse) / 86400000 : 1 / 0) > 7
        }
    }, {
        id: "default-permission-mode-config",
        content: async () => "Use /config to change your default permission mode (including Plan Mode)",
        cooldownSessions: 10,
        isRelevant: async () => {
            try {
                let A = b1(),
                    Q = zQ(),
                    B = Boolean(A.lastPlanModeUse),
                    G = Boolean(Q?.permissions?.defaultMode);
                return B && !G
            } catch (A) {
                return k(`Failed to check default-permission-mode-config tip relevance: ${A}`, {
                    level: "warn"
                }), !1
            }
        }
    }, {
        id: "git-worktrees",
        content: async () => "Use git worktrees to run multiple Claude sessions in parallel.",
        cooldownSessions: 10,
        isRelevant: async () => {
            try {
                let A = b1();
                return await sLA() <= 1 && A.numStartups > 50
            } catch (A) {
                return !1
            }
        }
    }, {
        id: "terminal-setup",
        content: async () => DQ.terminal === "Apple_Terminal" ? "Run /terminal-setup to enable convenient terminal integration like Option + Enter for new line and more" : "Run /terminal-setup to enable convenient terminal integration like Shift + Enter for new line and more",
        cooldownSessions: 10,
        async isRelevant() {
            let A = b1();
            if (DQ.terminal === "Apple_Terminal") return mi.isEnabled() && !A.optionAsMetaKeyInstalled;
            return mi.isEnabled() && !A.shiftEnterKeyBindingInstalled
        }
    }, {
        id: "shift-enter",
        content: async () => DQ.terminal === "Apple_Terminal" ? "Press Option+Enter to send a multi-line message" : "Press Shift+Enter to send a multi-line message",
        cooldownSessions: 10,
        async isRelevant() {
            let A = b1();
            return Boolean((DQ.terminal === "Apple_Terminal" ? A.optionAsMetaKeyInstalled : A.shiftEnterKeyBindingInstalled) && A.numStartups > 3)
        }
    }, {
        id: "shift-enter-setup",
        content: async () => DQ.terminal === "Apple_Terminal" ? "Run /terminal-setup to enable Option+Enter for new lines" : "Run /terminal-setup to enable Shift+Enter for new lines",
        cooldownSessions: 10,
        async isRelevant() {
            if (!CLA()) return !1;
            let A = b1();
            return !(DQ.terminal === "Apple_Terminal" ? A.optionAsMetaKeyInstalled : A.shiftEnterKeyBindingInstalled)
        }
    }, {
        id: "memory-command",
        content: async () => "Use /memory to view and manage Claude memory",
        cooldownSessions: 15,
        async isRelevant() {
            return b1().memoryUsageCount <= 0
        }
    }, {
        id: "theme-command",
        content: async () => "Use /theme to change the color theme",
        cooldownSessions: 20,
        isRelevant: async () => !0
    }, {
        id: "colorterm-truecolor",
        content: async () => "Try setting environment variable COLORTERM=truecolor for richer colors",
        cooldownSessions: 30,
        isRelevant: async () => !process.env.COLORTERM && V1.level < 3
    }, {
        id: "status-line",
        content: async () => "Use /statusline to set up a custom status line that will display beneath the input box",
        cooldownSessions: 25,
        isRelevant: async () => zQ().statusLine === void 0
    }, {
        id: "stickers-command",
        content: async () => "Use /stickers to order Claude Code swag",
        cooldownSessions: 20,
        isRelevant: async () => !0
    }, {
        id: "prompt-queue",
        content: async () => "Hit Enter to queue up additional messages while Claude is working.",
        cooldownSessions: 5,
        async isRelevant() {
            return b1().promptQueueUseCount <= 3
        }
    }, {
        id: "enter-to-steer-in-relatime",
        content: async () => "Send messages to Claude while it works to steer Claude in real-time",
        cooldownSessions: 20,
        isRelevant: async () => !0
    }, {
        id: "todo-list",
        content: async () => "Ask Claude to create a todo list when working on complex tasks to track progress and remain on track",
        cooldownSessions: 20,
        isRelevant: async () => !0
    }, {
        id: "vscode-command-install",
        content: async () => `Open the Command Palette (Cmd+Shift+P) and run "Shell Command: Install '${DQ.terminal==="vscode"?"code":DQ.terminal}' command in PATH" to enable IDE integration`,
        cooldownSessions: 0,
        async isRelevant() {
            if (!qTA()) return !1;
            if (kQ() !== "macos") return !1;
            switch (DQ.terminal) {
                case "vscode":
                    return !kA2();
                case "cursor":
                    return !yA2();
                case "windsurf":
                    return !vA2();
                default:
                    return !1
            }
        }
    }, {
        id: "ide-upsell-external-terminal",
        content: async () => "Connect Claude to your IDE · /ide",
        cooldownSessions: 4,
        async isRelevant() {
            if (yK()) return !1;
            if (k81().length !== 0) return !1;
            return bA2().length > 0
        }
    }, {
        id: "install-github-app",
        content: async () => "Run /install-github-app to tag @claude right from your Github issues and PRs",
        cooldownSessions: 10,
        isRelevant: async () => !b1().githubActionSetupCount
    }, {
        id: "install-slack-app",
        content: async () => "Run /install-slack-app to use Claude in Slack",
        cooldownSessions: 10,
        isRelevant: async () => !b1().slackAppInstallCount
    }, {
        id: "permissions",
        content: async () => "Use /permissions to pre-approve and pre-deny bash, edit, and MCP tools",
        cooldownSessions: 10,
        async isRelevant() {
            return b1().numStartups > 10
        }
    }, {
        id: "drag-and-drop-images",
        content: async () => "Did you know you can drag and drop image files into your terminal?",
        cooldownSessions: 10,
        isRelevant: async () => !0
    }, {
        id: "paste-images-mac",
        content: async () => "Paste images into Claude Code using control+v (not cmd+v!)",
        cooldownSessions: 10,
        isRelevant: async () => kQ() === "macos"
    }, {
        id: "double-esc",
        content: async () => "Double-tap esc to rewind the conversation to a previous point in time",
        cooldownSessions: 10,
        isRelevant: async () => !oG()
    }, {
        id: "double-esc-code-restore",
        content: async () => "Double-tap esc to rewind the code and/or conversation to a previous point in time",
        cooldownSessions: 10,
        isRelevant: async () => oG()
    }, {
        id: "continue",
        content: async () => "Run claude --continue or claude --resume to resume a conversation",
        cooldownSessions: 10,
        isRelevant: async () => !0
    }, {
        id: "rename-conversation",
        content: async () => "Name your conversations with /rename to find them easily in /resume later",
        cooldownSessions: 15,
        isRelevant: async () => Ym() && b1().numStartups > 10
    }, {
        id: "custom-commands",
        content: async () => "Create custom slash commands by adding .md files to .claude/commands/ in your project or ~/.claude/commands/ for commands that work in any project",
        cooldownSessions: 15,
        async isRelevant() {
            return b1().numStartups > 10
        }
    }, {
        id: "shift-tab",
        content: async () => `Hit ${jC.displayText} to cycle between default mode, auto-accept edit mode, and plan mode`,
        cooldownSessions: 10,
        isRelevant: async () => !0
    }, {
        id: "image-paste",
        content: async () => `Use ${W0A.displayText} to paste images from your clipboard`,
        cooldownSessions: 20,
        isRelevant: async () => !0
    }, {
        id: "config-thinking-mode",
        content: async () => "Use /config to set your default thinking mode preference",
        cooldownSessions: 10,
        isRelevant: async () => !0
    }, {
        id: "ultrathink-keyword",
        content: async () => "Type 'ultrathink' in your message to enable thinking for just that turn",
        cooldownSessions: 10,
        isRelevant: async () => !0
    }, {
        id: "btw-side-question",
        content: async () => "Start with 'btw' to ask a quick side question without interrupting Claude's current work",
        cooldownSessions: 15,
        isRelevant: async () => !0
    }, {
        id: "custom-agents",
        content: async () => "Use /agents to optimize specific tasks. Eg. Software Architect, Code Writer, Code Reviewer",
        cooldownSessions: 15,
        async isRelevant() {
            return b1().numStartups > 5
        }
    }, {
        id: "desktop-app",
        content: async () => "Run Claude Code locally or remotely using the Claude desktop app: https://claude.com/download?utm_source=claude_code&utm_campaign=desktop_app",
        cooldownSessions: 15,
        isRelevant: async () => kQ() !== "linux"
    }, {
        id: "web-app",
        content: async () => "Use Claude Code on the web: https://claude.ai/code?utm_source=claude_code&utm_campaign=web_app",
        cooldownSessions: 15,
        isRelevant: async () => !0
    }, {
        id: "mobile-app",
        content: async () => "Use /mobile to get Claude on your phone",
        cooldownSessions: 15,
        isRelevant: async () => !0
    }, {
        id: "opusplan-mode-reminder",
        content: async () => `Your default model setting is Opus Plan Mode. Press ${jC.displayText} twice to activate Plan Mode and plan with Claude Opus.`,
        cooldownSessions: 2,
        async isRelevant() {
            let A = b1(),
                B = V1A() === "opusplan",
                G = A.lastPlanModeUse ? (Date.now() - A.lastPlanModeUse) / 86400000 : 1 / 0;
            return B && G > 3
        }
    }, {
        id: "frontend-design-plugin",
        content: async (A) => {
            let Q = await t07(),
                B = sQ("suggestion", A.theme);
            if (!Q) return `Working with HTML/CSS? Add the frontend-design plugin:
${B("/plugin marketplace add anthropics/claude-code")}
${B("/plugin install frontend-design@claude-code-plugins")}`;
            return `Working with HTML/CSS? Install the frontend-design plugin:
${B("/plugin install frontend-design@claude-code-plugins")}`
        },
        cooldownSessions: 3,
        async isRelevant(A) {
            if (Vz("frontend-design@claude-code-plugins")) return !1;
            if (!A?.readFileState) return !1;
            return vk(A.readFileState).some((B) => /\.(html|css|htm)$/i.test(B))
        }
    }, {
        id: "guest-passes",
        content: async (A) => {
            let Q = sQ("claude", A.theme);
            return `┌──────────┐
      ) CC ${Q("✻")} ┊ (  You have free guest passes
     └──────────┘ ${Q("/passes")} to share`
        },
        cooldownSessions: 3,
        isRelevant: async () => {
            if (b1().hasVisitedPasses) return !1;
            let {
                eligible: Q
            } = yK1();
            return Q
        }
    }], AQ7 = []
});

