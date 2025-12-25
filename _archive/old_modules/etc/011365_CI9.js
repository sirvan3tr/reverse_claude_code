var CI9 = O(() => {
    I$();
    KZ7 = {
        type: "local",
        name: "stickers",
        description: "Order Claude Code stickers",
        isEnabled: () => !0,
        isHidden: !1,
        supportsNonInteractive: !1,
        async call() {
            if (await F5("https://www.stickermule.com/claudecode")) return {
                type: "text",
                value: "Opening sticker page in browser…"
            };
            else return {
                type: "text",
                value: "Failed to open browser. Visit: https://www.stickermule.com/claudecode"
            }
        },
        userFacingName() {
            return "stickers"
        }
    }, zI9 = KZ7
});
