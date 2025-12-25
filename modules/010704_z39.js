var z39 = O(() => {
    WH1();
    HN0 = l(JA(), 1), $47 = {
        aliases: ["settings"],
        type: "local-jsx",
        name: "config",
        description: "Open config panel",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, Q) {
            return HN0.createElement(tDA, {
                onClose: A,
                context: Q,
                defaultTab: "Config"
            })
        },
        userFacingName() {
            return "config"
        }
    }, E39 = $47
});

