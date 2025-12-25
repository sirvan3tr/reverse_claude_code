var qZ9 = O(() => {
    bA();
    UZ9();
    uW = l(JA(), 1), hbA = l(JA(), 1), hL0 = {
        ios: {
            url: "https://apps.apple.com/app/claude-by-anthropic/id6473753684"
        },
        android: {
            url: "https://play.google.com/store/apps/details?id=com.anthropic.claude"
        }
    };
    Y77 = {
        type: "local-jsx",
        name: "mobile",
        aliases: ["ios", "android"],
        description: "Show QR code to download the Claude mobile app",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A) {
            return uW.createElement(Z77, {
                onDone: A
            })
        },
        userFacingName() {
            return "mobile"
        }
    }, wZ9 = Y77
});
