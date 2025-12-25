var bY9 = O(() => {
    vY9();
    FQ();
    N0();
    XO0 = l(JA(), 1), kY9 = {
        type: "local-jsx",
        name: "passes",
        description: "Share a free week of Claude Code with friends",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A) {
            let B = !b1().hasVisitedPasses;
            if (B) d0((G) => ({
                ...G,
                hasVisitedPasses: !0
            }));
            return n("tengu_guest_passes_visited", {
                is_first_visit: B
            }), XO0.createElement(yY9, {
                onDone: A
            })
        },
        userFacingName() {
            return "passes"
        }
    }
});

