function Vs3() {
    let A = [];
    try {
        let Q = kQ();
        if (Q === "macos") {
            let B = xZ('ps aux | grep -E "Visual Studio Code|Code Helper|Cursor Helper|Windsurf Helper|IntelliJ IDEA|PyCharm|WebStorm|PhpStorm|RubyMine|CLion|GoLand|Rider|DataGrip|AppCode|DataSpell|Aqua|Gateway|Fleet|Android Studio" | grep -v grep') ?? "";
            for (let [G, Z] of Object.entries(WWA))
                for (let Y of Z.processKeywordsMac)
                    if (B.includes(Y)) {
                        A.push(G);
                        break
                    }
        } else if (Q === "windows") {
            let G = (xZ('tasklist | findstr /I "Code.exe Cursor.exe Windsurf.exe idea64.exe pycharm64.exe webstorm64.exe phpstorm64.exe rubymine64.exe clion64.exe goland64.exe rider64.exe datagrip64.exe appcode.exe dataspell64.exe aqua64.exe gateway64.exe fleet.exe studio64.exe"') ?? "").toLowerCase();
            for (let [Z, Y] of Object.entries(WWA))
                for (let J of Y.processKeywordsWindows)
                    if (G.includes(J.toLowerCase())) {
                        A.push(Z);
                        break
                    }
        } else if (Q === "linux") {
            let G = (xZ('ps aux | grep -E "code|cursor|windsurf|idea|pycharm|webstorm|phpstorm|rubymine|clion|goland|rider|datagrip|dataspell|aqua|gateway|fleet|android-studio" | grep -v grep') ?? "").toLowerCase();
            for (let [Z, Y] of Object.entries(WWA))
                for (let J of Y.processKeywordsLinux)
                    if (G.includes(J)) {
                        if (Z !== "vscode") {
                            A.push(Z);
                            break
                        } else if (!G.includes("cursor") && !G.includes("appcode")) {
                            A.push(Z);
                            break
                        }
                    }
        }
    } catch (Q) {
        t(Q)
    }
    return A
}

