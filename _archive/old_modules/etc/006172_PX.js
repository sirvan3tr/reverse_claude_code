var PX = O(() => {
    n5();
    AB();
    lcA();
    u6();
    FQ();
    N0();
    TuA();
    e2();
    o0();
    HQ();
    c1();
    G3();
    IP();
    a30();
    o30();
    r30();
    Q0();
    FY();
    QAA();
    jA2 = l(oj(), 1);
    WWA = {
        cursor: {
            ideKind: "vscode",
            displayName: "Cursor",
            processKeywordsMac: ["Cursor Helper", "Cursor.app"],
            processKeywordsWindows: ["cursor.exe"],
            processKeywordsLinux: ["cursor"]
        },
        windsurf: {
            ideKind: "vscode",
            displayName: "Windsurf",
            processKeywordsMac: ["Windsurf Helper", "Windsurf.app"],
            processKeywordsWindows: ["windsurf.exe"],
            processKeywordsLinux: ["windsurf"]
        },
        vscode: {
            ideKind: "vscode",
            displayName: "VS Code",
            processKeywordsMac: ["Visual Studio Code", "Code Helper"],
            processKeywordsWindows: ["code.exe"],
            processKeywordsLinux: ["code"]
        },
        intellij: {
            ideKind: "jetbrains",
            displayName: "IntelliJ IDEA",
            processKeywordsMac: ["IntelliJ IDEA"],
            processKeywordsWindows: ["idea64.exe"],
            processKeywordsLinux: ["idea", "intellij"]
        },
        pycharm: {
            ideKind: "jetbrains",
            displayName: "PyCharm",
            processKeywordsMac: ["PyCharm"],
            processKeywordsWindows: ["pycharm64.exe"],
            processKeywordsLinux: ["pycharm"]
        },
        webstorm: {
            ideKind: "jetbrains",
            displayName: "WebStorm",
            processKeywordsMac: ["WebStorm"],
            processKeywordsWindows: ["webstorm64.exe"],
            processKeywordsLinux: ["webstorm"]
        },
        phpstorm: {
            ideKind: "jetbrains",
            displayName: "PhpStorm",
            processKeywordsMac: ["PhpStorm"],
            processKeywordsWindows: ["phpstorm64.exe"],
            processKeywordsLinux: ["phpstorm"]
        },
        rubymine: {
            ideKind: "jetbrains",
            displayName: "RubyMine",
            processKeywordsMac: ["RubyMine"],
            processKeywordsWindows: ["rubymine64.exe"],
            processKeywordsLinux: ["rubymine"]
        },
        clion: {
            ideKind: "jetbrains",
            displayName: "CLion",
            processKeywordsMac: ["CLion"],
            processKeywordsWindows: ["clion64.exe"],
            processKeywordsLinux: ["clion"]
        },
        goland: {
            ideKind: "jetbrains",
            displayName: "GoLand",
            processKeywordsMac: ["GoLand"],
            processKeywordsWindows: ["goland64.exe"],
            processKeywordsLinux: ["goland"]
        },
        rider: {
            ideKind: "jetbrains",
            displayName: "Rider",
            processKeywordsMac: ["Rider"],
            processKeywordsWindows: ["rider64.exe"],
            processKeywordsLinux: ["rider"]
        },
        datagrip: {
            ideKind: "jetbrains",
            displayName: "DataGrip",
            processKeywordsMac: ["DataGrip"],
            processKeywordsWindows: ["datagrip64.exe"],
            processKeywordsLinux: ["datagrip"]
        },
        appcode: {
            ideKind: "jetbrains",
            displayName: "AppCode",
            processKeywordsMac: ["AppCode"],
            processKeywordsWindows: ["appcode.exe"],
            processKeywordsLinux: ["appcode"]
        },
        dataspell: {
            ideKind: "jetbrains",
            displayName: "DataSpell",
            processKeywordsMac: ["DataSpell"],
            processKeywordsWindows: ["dataspell64.exe"],
            processKeywordsLinux: ["dataspell"]
        },
        aqua: {
            ideKind: "jetbrains",
            displayName: "Aqua",
            processKeywordsMac: [],
            processKeywordsWindows: ["aqua64.exe"],
            processKeywordsLinux: []
        },
        gateway: {
            ideKind: "jetbrains",
            displayName: "Gateway",
            processKeywordsMac: [],
            processKeywordsWindows: ["gateway64.exe"],
            processKeywordsLinux: []
        },
        fleet: {
            ideKind: "jetbrains",
            displayName: "Fleet",
            processKeywordsMac: [],
            processKeywordsWindows: ["fleet.exe"],
            processKeywordsLinux: []
        },
        androidstudio: {
            ideKind: "jetbrains",
            displayName: "Android Studio",
            processKeywordsMac: ["Android Studio"],
            processKeywordsWindows: ["studio64.exe"],
            processKeywordsLinux: ["android-studio"]
        }
    };
    qTA = W0(() => {
        return v81(DQ.terminal)
    }), NTA = W0(() => {
        return XP(wU.terminal)
    }), yK = W0(() => {
        return qTA() || NTA() || Boolean(process.env.FORCE_CODE_TERMINAL)
    });
    Ys3 = As3(require("url").pathToFileURL(__filename).href), qBZ = y81(Ys3, "../");
    yA2 = W0(() => {
        try {
            return xZ("cursor --version"), !0
        } catch {
            return !1
        }
    }), vA2 = W0(() => {
        try {
            return xZ("windsurf --version"), !0
        } catch {
            return !1
        }
    }), kA2 = W0(() => {
        try {
            let A = xZ("code --help");
            return Boolean(A && A.includes("Visual Studio Code"))
        } catch {
            return !1
        }
    });
    _A2 = {
        code: "VS Code",
        cursor: "Cursor",
        windsurf: "Windsurf",
        antigravity: "Antigravity",
        vi: "Vim",
        vim: "Vim",
        nano: "nano",
        notepad: "Notepad",
        "start /wait notepad": "Notepad",
        emacs: "Emacs",
        subl: "Sublime Text",
        atom: "Atom"
    };
    gA2 = W0(async (A, Q) => {
        if (process.env.CLAUDE_CODE_IDE_HOST_OVERRIDE) return process.env.CLAUDE_CODE_IDE_HOST_OVERRIDE;
        if (kQ() !== "wsl" || !A) return "127.0.0.1";
        try {
            let G = tr3("ip route show | grep -i default", {
                encoding: "utf8"
            }).match(/default via (\d+\.\d+\.\d+\.\d+)/);
            if (G) {
                let Z = G[1];
                if (await t30(Z, Q)) return Z
            }
        } catch (B) {}
        return "127.0.0.1"
    })
});
