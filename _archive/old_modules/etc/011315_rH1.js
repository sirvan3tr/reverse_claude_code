function rH1(A) {
    let Q = j_.resolve(A);
    if (i$.existsSync(Q) && i$.statSync(Q).isDirectory()) {
        let G = j_.join(Q, ".claude-plugin", "marketplace.json"),
            Z = j_.join(Q, ".claude-plugin", "plugin.json");
        if (i$.existsSync(G)) return vO0(G);
        else if (i$.existsSync(Z)) return yO0(Z);
        else return {
            success: !1,
            errors: [{
                path: "directory",
                message: "No manifest found in directory. Expected .claude-plugin/marketplace.json or .claude-plugin/plugin.json"
            }],
            warnings: [],
            filePath: Q,
            fileType: "plugin"
        }
    }
    switch (gG7(A)) {
        case "plugin":
            return yO0(A);
        case "marketplace":
            return vO0(A);
        case "unknown": {
            if (!i$.existsSync(Q)) return {
                success: !1,
                errors: [{
                    path: "file",
                    message: `File not found: ${Q}`
                }],
                warnings: [],
                filePath: Q,
                fileType: "plugin"
            };
            try {
                let G = i$.readFileSync(Q, {
                        encoding: "utf-8"
                    }),
                    Z = JSON.parse(G);
                if (Array.isArray(Z.plugins)) return vO0(A)
            } catch {}
            return yO0(A)
        }
    }
}
