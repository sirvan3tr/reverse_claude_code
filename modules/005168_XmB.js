var XmB = O(() => {
    bT();
    HW();
    AIA();
    hC();
    dN();
    YmB();
    DR = h7("AzureCliCredential"), JmB = {
        getSafeWorkingDir() {
            if (process.platform === "win32") {
                let A = process.env.SystemRoot || process.env.SYSTEMROOT;
                if (!A) DR.getToken.warning("The SystemRoot environment variable is not set. This may cause issues when using the Azure CLI credential."), A = "C:\\Windows";
                return A
            } else return "/bin"
        },
        async getAzureCliAccessToken(A, Q, B, G) {
            let Z = [],
                Y = [];
            if (Q) Z = ["--tenant", Q];
            if (B) Y = ["--subscription", `"${B}"`];
            return new Promise((J, X) => {
                try {
                    UT3.execFile("az", ["account", "get-access-token", "--output", "json", "--resource", A, ...Z, ...Y], {
                        cwd: JmB.getSafeWorkingDir(),
                        shell: !0,
                        timeout: G
                    }, (I, W, K) => {
                        J({
                            stdout: W,
                            stderr: K,
                            error: I
                        })
                    })
                } catch (I) {
                    X(I)
                }
            })
        }
    }
});
