function sm5({
    title: A,
    decisionReason: Q
}) {
    let [B] = A2();

    function G() {
        switch (Q.type) {
            case "subcommandResults":
                return G4.default.createElement(T, {
                    flexDirection: "column"
                }, Array.from(Q.reasons.entries()).map(([Z, Y]) => {
                    let J = Y.behavior === "allow" ? sQ("success", B)(G1.tick) : sQ("error", B)(G1.cross);
                    return G4.default.createElement(T, {
                        flexDirection: "column",
                        key: Z
                    }, G4.default.createElement(C, null, J, " ", Z), Y.decisionReason !== void 0 && Y.decisionReason.type !== "subcommandResults" && G4.default.createElement(C, null, "  ", "⎿", "  ", G4.default.createElement(_3, null, mk2(Y.decisionReason))), Y.behavior === "ask" && (() => {
                        let X = nYA(Y.suggestions);
                        return X.length > 0 ? G4.default.createElement(C, null, "  ", "⎿", "  ", "Suggested rules:", " ", G4.default.createElement(_3, null, X.map((I) => V1.bold(s5(I))).join(", "))) : null
                    })())
                }));
            default:
                return G4.default.createElement(C, null, G4.default.createElement(_3, null, mk2(Q)))
        }
    }
    return G4.default.createElement(T, {
        flexDirection: "column"
    }, A && G4.default.createElement(C, null, A), G())
}

