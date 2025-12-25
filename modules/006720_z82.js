async function z82(A) {
    switch (kQ()) {
        case "macos": {
            let {
                code: B
            } = await WQ("open", ["-a", "Google Chrome", A]);
            return B === 0
        }
        case "windows": {
            let {
                code: B
            } = await WQ("rundll32", ["url,OpenURL", A]);
            return B === 0
        }
        case "linux": {
            let B = ["google-chrome", "google-chrome-stable"];
            for (let G of B) {
                let {
                    code: Z
                } = await WQ(G, [A]);
                if (Z === 0) return !0
            }
            return !1
        }
        default:
            return !1
    }
}

