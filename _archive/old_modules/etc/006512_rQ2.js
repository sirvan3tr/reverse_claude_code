var rQ2 = U((p15, oQ2) => {
    var d15 = LA("path");
    p15.checkPath = function(Q) {
        if (process.platform === "win32") {
            if (/[<>:"|?*]/.test(Q.replace(d15.parse(Q).root, ""))) {
                let G = Error(`Path contains invalid characters: ${Q}`);
                throw G.code = "EINVAL", G
            }
        }
    }
});
