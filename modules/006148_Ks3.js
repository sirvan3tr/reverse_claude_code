function Ks3() {
    try {
        if (kQ() !== "macos") return null;
        let Q = process.ppid;
        for (let B = 0; B < 10; B++) {
            if (!Q || Q === 0 || Q === 1) break;
            let G = xZ(`ps -o command= -p ${Q}`)?.trim();
            if (G) {
                let Y = {
                        "Visual Studio Code.app": "code",
                        "Cursor.app": "cursor",
                        "Windsurf.app": "windsurf",
                        "Visual Studio Code - Insiders.app": "code",
                        "VSCodium.app": "codium"
                    },
                    J = "/Contents/MacOS/Electron";
                for (let [X, I] of Object.entries(Y)) {
                    let W = G.indexOf(X + "/Contents/MacOS/Electron");
                    if (W !== -1) {
                        let K = W + X.length;
                        return G.substring(0, K) + "/Contents/Resources/app/bin/" + I
                    }
                }
            }
            let Z = xZ(`ps -o ppid= -p ${Q}`)?.trim();
            if (!Z) break;
            Q = parseInt(Z.trim())
        }
        return null
    } catch {
        return null
    }
}

