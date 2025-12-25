var WmB = O(() => {
    HW();
    hC();
    bT();
    dN();
    AIA();
    Pu = h7("AzureDeveloperCliCredential"), ImB = {
        getSafeWorkingDir() {
            if (process.platform === "win32") {
                let A = process.env.SystemRoot || process.env.SYSTEMROOT;
                if (!A) Pu.getToken.warning("The SystemRoot environment variable is not set. This may cause issues when using the Azure Developer CLI credential."), A = "C:\\Windows";
                return A
            } else return "/bin"
        },
        async getAzdAccessToken(A, Q, B) {
            let G = [];
            if (Q) G = ["--tenant-id", Q];
            return new Promise((Z, Y) => {
                try {
                    wT3.execFile("azd", ["auth", "token", "--output", "json", ...A.reduce((J, X) => J.concat("--scope", X), []), ...G], {
                        cwd: ImB.getSafeWorkingDir(),
                        timeout: B
                    }, (J, X, I) => {
                        Z({
                            stdout: X,
                            stderr: I,
                            error: J
                        })
                    })
                } catch (J) {
                    Y(J)
                }
            })
        }
    }
});
