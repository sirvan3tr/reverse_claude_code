var DkA = O(() => {
    c1();
    V2();
    I$();
    VK1();
    FQ();
    Ko2();
    Vo2 = l(JA(), 1), qA7 = {
        type: "local-jsx",
        name: "extra-usage",
        description: "Configure extra usage to keep working when limits are hit",
        isEnabled: () => {
            if (process.env.DISABLE_EXTRA_USAGE_COMMAND) return !1;
            if (!zB()) return !1;
            if (bP()) return !0;
            let A = O6();
            return A === "pro" || A === "max"
        },
        isHidden: !1,
        async call(A, Q) {
            let B = O6(),
                G = B === "team" || B === "enterprise",
                Z = xk(),
                Y = bP(),
                J = Y3()?.hasExtraUsageEnabled === !0;
            if (!Z && G) {
                if (Y) {
                    try {
                        let I = await Wo2("limit_increase", ["pending", "dismissed"]);
                        if (I && I.length > 0) return A("You have already submitted a request for extra usage to your admin."), null
                    } catch (I) {
                        t(I)
                    }
                    try {
                        return await Io2({
                            request_type: "limit_increase",
                            details: null
                        }), A(J ? "Request sent to your admin to increase extra usage." : "Request sent to your admin to enable extra usage."), null
                    } catch (I) {
                        t(I)
                    }
                }
                return A("Please contact your admin to manage extra usage settings."), null
            }
            let X = G ? "https://claude.ai/admin-settings/usage" : "https://claude.ai/settings/usage";
            try {
                return await F5(X), Vo2.default.createElement(HkA, {
                    startingMessage: "Starting new login following /extra-usage. Exit with Ctrl-C to use existing account.",
                    onDone: (I) => {
                        Q.onChangeAPIKey(), A(I ? "Login successful" : "Login interrupted")
                    }
                })
            } catch (I) {
                t(I), A(`Failed to open browser. Please visit ${X} to see your extra usage.`)
            }
            return null
        },
        userFacingName() {
            return "extra-usage"
        }
    }, Sd = qA7
});

