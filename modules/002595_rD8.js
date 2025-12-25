function rD8(A) {
    let Q = Vi(!0),
        B = {
            networkConfig: {
                api: "https://statsig.anthropic.com/v1/"
            },
            environment: {
                tier: ["test", "dev"].includes("production") ? "development" : "production"
            },
            includeCurrentPageUrlWithEvents: !1,
            logLevel: _rA.LogLevel.None,
            storageProvider: new SM1,
            customUserCacheKeyFunc: (Y, J) => {
                return aD8("sha1").update(Y).update(J.userID || "").digest("hex").slice(0, 10)
            }
        },
        G = new _rA.StatsigClient(A, Q, B);
    G.on("error", () => {
        SQ.head("https://api.anthropic.com/api/hello").catch(() => {})
    });
    let Z = G.initializeAsync();
    return process.on("beforeExit", async () => {
        await G.flush()
    }), process.on("exit", () => {
        G.flush()
    }), {
        client: G,
        initialized: Z
    }
}

