function cD1({
    customApiKeyTruncated: A,
    onDone: Q
}) {
    function B(Z) {
        switch (Z) {
            case "yes": {
                d0((Y) => ({
                    ...Y,
                    customApiKeyResponses: {
                        ...Y.customApiKeyResponses,
                        approved: [...Y.customApiKeyResponses?.approved ?? [], A]
                    }
                })), Q();
                break
            }
            case "no": {
                d0((Y) => ({
                    ...Y,
                    customApiKeyResponses: {
                        ...Y.customApiKeyResponses,
                        rejected: [...Y.customApiKeyResponses?.rejected ?? [], A]
                    }
                })), Q();
                break
            }
        }
    }
    let G = xQ();
    return TD.default.createElement(TD.default.Fragment, null, TD.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1,
        borderStyle: "round",
        borderColor: "warning"
    }, TD.default.createElement(C, {
        bold: !0,
        color: "warning"
    }, "Detected a custom API key in your environment"), TD.default.createElement(C, null, TD.default.createElement(C, {
        bold: !0
    }, "ANTHROPIC_API_KEY"), TD.default.createElement(C, null, ": sk-ant-...", A)), TD.default.createElement(C, null, "Do you want to use this API key?"), TD.default.createElement(x0, {
        defaultValue: "no",
        defaultFocusValue: "no",
        options: [{
            label: "Yes",
            value: "yes"
        }, {
            label: TD.default.createElement(C, null, "No (", TD.default.createElement(C, {
                bold: !0
            }, "recommended"), ")"),
            value: "no"
        }],
        onChange: (Z) => B(Z),
        onCancel: () => B("no")
    })), TD.default.createElement(T, {
        marginLeft: 3
    }, TD.default.createElement(C, {
        dimColor: !0
    }, G.pending ? TD.default.createElement(TD.default.Fragment, null, "Press ", G.keyName, " again to exit") : TD.default.createElement(TD.default.Fragment, null, "Enter to confirm ", G1.dot, " Esc to cancel"))))
}
