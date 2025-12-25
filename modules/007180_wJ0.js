function wJ0({
    isDisabled: A = !1,
    visibleOptionCount: Q = 5,
    options: B,
    defaultValue: G = [],
    onCancel: Z,
    onChange: Y,
    onFocus: J,
    focusValue: X,
    submitButtonText: I,
    onSubmit: W
}) {
    let K = GJ2({
            isDisabled: A,
            visibleOptionCount: Q,
            options: B,
            defaultValue: G,
            onChange: Y,
            onCancel: Z,
            onFocus: J,
            focusValue: X,
            submitButtonText: I,
            onSubmit: W
        }),
        V = B.length.toString().length;
    return Cz.default.createElement(T, {
        flexDirection: "column"
    }, Cz.default.createElement(T, {
        flexDirection: "column"
    }, K.visibleOptions.map((H, D) => {
        let F = K.focusedValue === H.value && !K.isSubmitFocused,
            E = K.selectedValues.includes(H.value),
            z = H.index === K.visibleFromIndex,
            $ = H.index === K.visibleToIndex - 1,
            L = K.visibleToIndex < B.length,
            N = K.visibleFromIndex > 0,
            M = K.visibleFromIndex + D + 1;
        if (H.type === "input") {
            let R = K.inputValues.get(H.value) || "";
            return Cz.default.createElement(T, {
                key: String(H.value),
                gap: 1
            }, Cz.default.createElement(aKA, {
                option: H,
                isFocused: F,
                isSelected: !1,
                shouldShowDownArrow: L && $,
                shouldShowUpArrow: N && z,
                maxIndexWidth: V,
                index: M,
                inputValue: R,
                onInputChange: (j) => {
                    K.updateInputValue(H.value, j)
                },
                onSubmit: () => {},
                onExit: () => {
                    Z()
                },
                layout: "compact"
            }, Cz.default.createElement(C, {
                color: E ? "success" : void 0
            }, "[", E ? G1.tick : " ", "]", " ")))
        }
        return Cz.default.createElement(T, {
            key: String(H.value),
            gap: 1
        }, Cz.default.createElement(yi, {
            isFocused: F,
            isSelected: !1,
            shouldShowDownArrow: L && $,
            shouldShowUpArrow: N && z,
            description: H.description
        }, Cz.default.createElement(C, {
            dimColor: !0
        }, `${M}.`.padEnd(V)), Cz.default.createElement(C, {
            color: E ? "success" : void 0
        }, "[", E ? G1.tick : " ", "]"), Cz.default.createElement(C, {
            color: F ? "suggestion" : void 0
        }, H.label)))
    })), I && W && Cz.default.createElement(T, {
        marginTop: 0,
        gap: 1
    }, K.isSubmitFocused ? Cz.default.createElement(C, {
        color: "suggestion"
    }, G1.pointer) : Cz.default.createElement(C, null, " "), Cz.default.createElement(T, {
        marginLeft: 3
    }, Cz.default.createElement(C, {
        color: K.isSubmitFocused ? "suggestion" : void 0,
        bold: !0
    }, I))))
}
