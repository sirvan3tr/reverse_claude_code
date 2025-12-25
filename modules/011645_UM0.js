var UM0 = O(() => {
    o2();
    oW9();
    bN();
    LFA = d2.enum(["userSettings", "projectSettings", "localSettings", "session", "cliArg"]), VD1 = d2.discriminatedUnion("type", [d2.object({
        type: d2.literal("addRules"),
        rules: d2.array(KD1),
        behavior: d2.enum(["allow", "deny", "ask"]),
        destination: LFA
    }), d2.object({
        type: d2.literal("replaceRules"),
        rules: d2.array(KD1),
        behavior: d2.enum(["allow", "deny", "ask"]),
        destination: LFA
    }), d2.object({
        type: d2.literal("removeRules"),
        rules: d2.array(KD1),
        behavior: d2.enum(["allow", "deny", "ask"]),
        destination: LFA
    }), d2.object({
        type: d2.literal("setMode"),
        mode: FzB,
        destination: LFA
    }), d2.object({
        type: d2.literal("addDirectories"),
        directories: d2.array(d2.string()),
        destination: LFA
    }), d2.object({
        type: d2.literal("removeDirectories"),
        directories: d2.array(d2.string()),
        destination: LFA
    })])
});

