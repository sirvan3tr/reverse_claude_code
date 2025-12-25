var SI9 = O(() => {
    bA();
    o0();
    C8();
    m6();
    eH1();
    X3();
    J6();
    F3();
    N0();
    i6 = l(JA(), 1);
    PI9 = {
        type: "local-jsx",
        name: "tag",
        userFacingName() {
            return "tag"
        },
        description: "Toggle a searchable tag on the current session",
        isEnabled: () => !1,
        isHidden: !1,
        argumentHint: "<tag-name>",
        async call(A, Q, B) {
            if (B = B?.trim() || "", UFA.includes(B) || $FA.includes(B)) return i6.createElement(TI9, {
                onDone: A
            });
            if (!B) return i6.createElement(TI9, {
                onDone: A
            });
            return i6.createElement(MZ7, {
                tagName: B,
                onDone: A
            })
        }
    }
});

