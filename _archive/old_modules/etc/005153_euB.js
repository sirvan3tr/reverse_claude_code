var euB = O(() => {
    huB();
    cuB();
    H00();
    WT3 = JT3(suB.execFile), N00 = ruB.dirname(YT3(require("url").pathToFileURL(__filename).href)), luB = ruB.join(N00, "xdg-open"), {
        platform: sXA,
        arch: iuB
    } = q00;
    Ga = {};
    Ba(Ga, "chrome", () => r21({
        darwin: "google chrome",
        win32: "chrome",
        linux: ["google-chrome", "google-chrome-stable", "chromium"]
    }, {
        wsl: {
            ia32: "/mnt/c/Program Files (x86)/Google/Chrome/Application/chrome.exe",
            x64: ["/mnt/c/Program Files/Google/Chrome/Application/chrome.exe", "/mnt/c/Program Files (x86)/Google/Chrome/Application/chrome.exe"]
        }
    }));
    Ba(Ga, "brave", () => r21({
        darwin: "brave browser",
        win32: "brave",
        linux: ["brave-browser", "brave"]
    }, {
        wsl: {
            ia32: "/mnt/c/Program Files (x86)/BraveSoftware/Brave-Browser/Application/brave.exe",
            x64: ["/mnt/c/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe", "/mnt/c/Program Files (x86)/BraveSoftware/Brave-Browser/Application/brave.exe"]
        }
    }));
    Ba(Ga, "firefox", () => r21({
        darwin: "firefox",
        win32: String.raw`C:\Program Files\Mozilla Firefox\firefox.exe`,
        linux: "firefox"
    }, {
        wsl: "/mnt/c/Program Files/Mozilla Firefox/firefox.exe"
    }));
    Ba(Ga, "edge", () => r21({
        darwin: "microsoft edge",
        win32: "msedge",
        linux: ["microsoft-edge", "microsoft-edge-dev"]
    }, {
        wsl: "/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
    }));
    Ba(Ga, "browser", () => "browser");
    Ba(Ga, "browserPrivate", () => "browserPrivate");
    DT3 = VT3
});
