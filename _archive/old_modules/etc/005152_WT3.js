var WT3, N00, luB, sXA, iuB, nuB = async (A, Q) => {
    let B;
    for (let G of A) try {
        return await Q(G)
    } catch (Z) {
        B = Z
    }
    throw B
}, B_A = async (A) => {
    if (A = {
            wait: !1,
            background: !1,
            newInstance: !1,
            allowNonzeroExitCode: !1,
            ...A
        }, Array.isArray(A.app)) return nuB(A.app, (X) => B_A({
        ...A,
        app: X
    }));
    let {
        name: Q,
        arguments: B = []
    } = A.app ?? {};
    if (B = [...B], Array.isArray(Q)) return nuB(Q, (X) => B_A({
        ...A,
        app: {
            name: X,
            arguments: B
        }
    }));
    if (Q === "browser" || Q === "browserPrivate") {
        let X = {
                "com.google.chrome": "chrome",
                "google-chrome.desktop": "chrome",
                "com.brave.Browser": "brave",
                "org.mozilla.firefox": "firefox",
                "firefox.desktop": "firefox",
                "com.microsoft.msedge": "edge",
                "com.microsoft.edge": "edge",
                "com.microsoft.edgemac": "edge",
                "microsoft-edge.desktop": "edge"
            },
            I = {
                chrome: "--incognito",
                brave: "--incognito",
                firefox: "--private-window",
                edge: "--inPrivate"
            },
            W = Qa ? await KT3() : await w00();
        if (W.id in X) {
            let K = X[W.id];
            if (Q === "browserPrivate") B.push(I[K]);
            return B_A({
                ...A,
                app: {
                    name: Ga[K],
                    arguments: B
                }
            })
        }
        throw Error(`${W.name} is not supported as a default browser`)
    }
    let G, Z = [],
        Y = {};
    if (sXA === "darwin") {
        if (G = "open", A.wait) Z.push("--wait-apps");
        if (A.background) Z.push("--background");
        if (A.newInstance) Z.push("--new");
        if (Q) Z.push("-a", Q)
    } else if (sXA === "win32" || Qa && !rXA() && !Q) {
        if (G = await F00(), Z.push("-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand"), !Qa) Y.windowsVerbatimArguments = !0;
        let X = ["Start"];
        if (A.wait) X.push("-Wait");
        if (Q) {
            if (X.push(`"\`"${Q}\`""`), A.target) B.push(A.target)
        } else if (A.target) X.push(`"${A.target}"`);
        if (B.length > 0) B = B.map((I) => `"\`"${I}\`""`), X.push("-ArgumentList", B.join(","));
        A.target = ouB.from(X.join(" "), "utf16le").toString("base64")
    } else {
        if (Q) G = Q;
        else {
            let X = !N00 || N00 === "/",
                I = !1;
            try {
                await XT3.access(luB, IT3.X_OK), I = !0
            } catch {}
            G = q00.versions.electron ?? (sXA === "android" || X || !I) ? "xdg-open" : luB
        }
        if (B.length > 0) Z.push(...B);
        if (!A.wait) Y.stdio = "ignore", Y.detached = !0
    }
    if (sXA === "darwin" && B.length > 0) Z.push("--args", ...B);
    if (A.target) Z.push(A.target);
    let J = suB.spawn(G, Z, Y);
    if (A.wait) return new Promise((X, I) => {
        J.once("error", I), J.once("close", (W) => {
            if (!A.allowNonzeroExitCode && W > 0) {
                I(Error(`Exited with code ${W}`));
                return
            }
            X(J)
        })
    });
    return J.unref(), J
}, VT3 = (A, Q) => {
    if (typeof A !== "string") throw TypeError("Expected a `target`");
    return B_A({
        ...Q,
        target: A
    })
}, HT3 = (A, Q) => {
    if (typeof A !== "string" && !Array.isArray(A)) throw TypeError("Expected a valid `name`");
    let {
        arguments: B = []
    } = Q ?? {};
    if (B !== void 0 && B !== null && !Array.isArray(B)) throw TypeError("Expected `appArguments` as Array type");
    return B_A({
        ...Q,
        app: {
            name: A,
            arguments: B
        }
    })
}, Ga, DT3;
