var M39 = O(() => {
    zM();
    V2();
    yk();
    KZ();
    L47 = {
        type: "local",
        name: "cost",
        description: "Show the total cost and duration of the current session",
        isEnabled: () => !0,
        get isHidden() {
            return zB()
        },
        supportsNonInteractive: !0,
        async call() {
            if (v9("cost"), zB()) {
                let A;
                if (iR.isUsingOverage) A = "You are currently using your overages to power your Claude Code usage. We will automatically switch you back to your subscription rate limits when they reset";
                else A = "You are currently using your subscription to power your Claude Code usage";
                return {
                    type: "text",
                    value: A
                }
            }
            return {
                type: "text",
                value: Mg1()
            }
        },
        userFacingName() {
            return "cost"
        }
    }, O39 = L47
});
