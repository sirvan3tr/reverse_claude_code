function md2({
    question: A,
    questions: Q,
    currentQuestionIndex: B,
    answers: G,
    questionStates: Z,
    hideSubmitTab: Y = !1,
    onUpdateQuestionState: J,
    onAnswer: X,
    onTextInputFocus: I,
    onCancel: W,
    onSubmit: K
}) {
    let V = SL.useCallback(($) => {
            I($ === "__other__")
        }, [I]),
        H = A.options.map(($) => ({
            type: "text",
            value: $.label,
            label: $.label,
            description: $.description
        })),
        D = A.question,
        F = Z[D],
        E = {
            type: "input",
            value: "__other__",
            label: "Other",
            placeholder: A.multiSelect ? "Type something" : "Type something.",
            initialValue: F?.textInputValue ?? "",
            onChange: ($) => {
                J(D, {
                    textInputValue: $
                }, A.multiSelect ?? !1)
            }
        },
        z = [...H, E];
    return SL.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, SL.default.createElement($8, {
        dividerColor: "inactive"
    }), SL.default.createElement(T, {
        flexDirection: "column",
        paddingTop: 0
    }, SL.default.createElement(ZW1, {
        questions: Q,
        currentQuestionIndex: B,
        answers: G,
        hideSubmitTab: Y
    }), SL.default.createElement(aVA, {
        title: A.question,
        color: "text"
    }), SL.default.createElement(T, {
        marginTop: 1
    }, A.multiSelect ? SL.default.createElement(wJ0, {
        key: A.question,
        options: z,
        defaultValue: Z[A.question]?.selectedValue,
        onChange: ($) => {
            J(D, {
                selectedValue: $
            }, !0);
            let L = $.includes("__other__") ? Z[D]?.textInputValue : void 0,
                N = $.filter((M) => M !== "__other__").concat(L ? [L] : []);
            X(D, N, void 0, !1)
        },
        onFocus: V,
        onCancel: W,
        submitButtonText: B === Q.length - 1 ? "Submit" : "Next",
        onSubmit: K
    }) : SL.default.createElement(x0, {
        key: A.question,
        options: z,
        defaultValue: Z[A.question]?.selectedValue,
        onChange: ($) => {
            J(D, {
                selectedValue: $
            }, !1);
            let L = $ === "__other__" ? Z[D]?.textInputValue : void 0;
            X(D, $, L)
        },
        onFocus: V,
        onCancel: W,
        layout: "compact-vertical"
    })), SL.default.createElement(T, {
        marginTop: 1
    }, SL.default.createElement(C, {
        color: "inactive",
        dimColor: !0
    }, "Enter to select · Tab/Arrow keys to navigate · Esc to cancel"))))
}
