function s77({
    onDone: A,
    onAction: Q,
    skillDir: B
}) {
    let [G, Z] = zq.useState(!1), Y = cbA(B, "year_in_review.js"), J = lbA(Y);
    x1((W, K) => {
        if (K.escape && !G) A(void 0, {
            display: "skip"
        })
    });
    let X = J ? [{
        label: "Play animation",
        value: "play",
        description: "Watch your year in review"
    }, {
        label: "Edit content",
        value: "edit",
        description: "Modify the animation"
    }, {
        label: "Fix errors",
        value: "fix",
        description: "Fix validation or rendering issues"
    }, {
        label: "Regenerate",
        value: "regenerate",
        description: "Create a new animation from scratch"
    }] : [{
        label: "Let's go!",
        value: "regenerate",
        description: "Generate your personalized animation"
    }];

    function I(W) {
        if (Z(!0), W === "play") ZO0(B), A(void 0, {
            display: "skip"
        });
        else Q(W)
    }
    if (G) return null;
    return I4.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderColor: "claude",
        paddingX: 2,
        paddingY: 1
    }, I4.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, I4.createElement(C, {
        bold: !0,
        color: "claude"
    }, "Think Back on 2025 with Claude Code"), I4.createElement(T, {
        marginTop: 1
    }, I4.createElement(C, {
        dimColor: !0
    }, "Generate your 2025 Claude Code Think Back (takes a few minutes to run)"))), !J && I4.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, I4.createElement(C, null, "Relive your year of coding with Claude."), I4.createElement(C, {
        dimColor: !0
    }, "We'll create a personalized ASCII animation celebrating your journey.")), I4.createElement(x0, {
        options: X,
        onChange: I,
        onCancel: () => A(void 0, {
            display: "skip"
        }),
        visibleOptionCount: 5
    }), I4.createElement(T, {
        marginTop: 1
    }, I4.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "Enter to select · Esc to cancel")))
}

