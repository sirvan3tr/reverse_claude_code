var KVQ = O(() => {
    ak4 = {
        visibilityState: "visible",
        documentElement: {
            lang: "en"
        },
        addEventListener: (A, Q) => {}
    }, ok4 = {
        document: ak4,
        location: {
            href: "node://localhost",
            pathname: "/"
        },
        addEventListener: (A, Q) => {
            if (A === "beforeunload") process.on("exit", () => {
                if (typeof Q === "function") Q({});
                else Q.handleEvent({})
            })
        },
        focus: () => {},
        innerHeight: 768,
        innerWidth: 1024
    }, rk4 = {
        sendBeacon: (A, Q) => {
            return !0
        },
        userAgent: "Mozilla/5.0 (Node.js) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0",
        language: "en-US"
    };
    if (typeof window > "u") global.window = ok4;
    if (typeof navigator > "u") global.navigator = rk4
});
