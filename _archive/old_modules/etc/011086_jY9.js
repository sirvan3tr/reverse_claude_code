var jY9 = O(() => {
    wY();
    YO0();
    Pw();
    IV1();
    JG7 = {
        type: "local",
        name: "thinkback-play",
        description: "Play the thinkback animation",
        isEnabled: () => gZ("tengu_thinkback"),
        isHidden: !0,
        supportsNonInteractive: !1,
        async call() {
            let A = TR(),
                Q = YG7(),
                B = A.plugins[Q];
            if (!B || B.length === 0) return {
                type: "text",
                value: "Thinkback plugin not installed. Run /think-back first to install it."
            };
            let G = B[0];
            if (!G?.installPath) return {
                type: "text",
                value: "Thinkback plugin installation path not found."
            };
            let Z = RY9(G.installPath, "skills", ZG7),
                Y = RY9(Z, "year_in_review.js");
            if (!GG7(Y)) return {
                type: "text",
                value: "No animation found. Run /think-back first to generate one."
            };
            return {
                type: "text",
                value: ZO0(Z).message
            }
        },
        userFacingName() {
            return "thinkback-play"
        }
    }, _Y9 = JG7
});
