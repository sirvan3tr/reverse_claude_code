var W79 = O(() => {
    I$();
    FQ();
    N0();
    KZ();
    A67 = {
        type: "local",
        name: "install-slack-app",
        description: "Install the Claude Slack app",
        isEnabled: () => !0,
        isHidden: !1,
        supportsNonInteractive: !1,
        async call() {
            if (v9("slack-app"), n("tengu_install_slack_app_clicked", {}), d0((Q) => ({
                    ...Q,
                    slackAppInstallCount: (Q.slackAppInstallCount ?? 0) + 1
                })), await F5(X79)) return {
                type: "text",
                value: "Opening Slack app installation page in browser…"
            };
            else return {
                type: "text",
                value: `Couldn't open browser. Visit: ${X79}`
            }
        },
        userFacingName() {
            return "install-slack-app"
        }
    }, I79 = A67
});

