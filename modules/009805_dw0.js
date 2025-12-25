function dw0({
    hostPattern: {
        host: A
    },
    onUserResponse: Q
}) {
    function B(Z) {
        switch (Z) {
            case "yes":
                Q({
                    allow: !0,
                    persistToSettings: !1
                });
                break;
            case "yes-dont-ask-again":
                Q({
                    allow: !0,
                    persistToSettings: !0
                });
                break;
            case "no":
                Q({
                    allow: !1,
                    persistToSettings: !1
                });
                break
        }
    }
    return GY.createElement(WJ, {
        title: "Network request outside of sandbox"
    }, GY.createElement(T, {
        flexDirection: "column",
        paddingX: 2,
        paddingY: 1
    }, GY.createElement(T, null, GY.createElement(C, {
        dimColor: !0
    }, "Host:"), GY.createElement(C, null, " ", A)), GY.createElement(T, {
        marginTop: 1
    }, GY.createElement(C, null, "Do you want to allow this connection?")), GY.createElement(T, null, GY.createElement(x0, {
        options: [{
            label: "Yes",
            value: "yes"
        }, {
            label: GY.createElement(C, null, "Yes, and don't ask again for ", GY.createElement(C, {
                bold: !0
            }, A)),
            value: "yes-dont-ask-again"
        }, {
            label: GY.createElement(C, null, "No, and tell Claude what to do differently ", GY.createElement(C, {
                bold: !0
            }, "(esc)")),
            value: "no"
        }],
        onChange: B,
        onCancel: () => {
            Q({
                allow: !1,
                persistToSettings: !1
            })
        }
    }))))
}
