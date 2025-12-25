var DI9 = O(() => {
    DI();
    bA();
    DB();
    DI();
    DB();
    o0();
    WI9();
    G3();
    VI9 = l(JA(), 1);
    GZ7 = {
        name: "sandbox",
        get description() {
            let A = _B.isSandboxingEnabled(),
                Q = _B.isAutoAllowBashIfSandboxedEnabled(),
                B = _B.areUnsandboxedCommandsAllowed(),
                G = _B.areSandboxSettingsLockedByPolicy(),
                Z = A ? "✓" : "○",
                Y = "sandbox disabled";
            if (A) Y = Q ? "sandbox enabled (auto-allow)" : "sandbox enabled", Y += B ? ", fallback allowed" : "";
            if (G) Y += " (managed)";
            return `${Z} ${Y} (⏎ to configure)`
        },
        argumentHint: 'exclude "command pattern"',
        isEnabled: () => !0,
        isHidden: !_B.isSupportedPlatform(kQ()),
        type: "local-jsx",
        userFacingName: () => "sandbox",
        call: BZ7
    }, HI9 = GZ7
});

