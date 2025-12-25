function iH1({
    agentName: A,
    currentColor: Q = "automatic",
    onConfirm: B
}) {
    let [G, Z] = c$.useState(Math.max(0, FFA.findIndex((J) => J === Q)));
    x1((J, X) => {
        if (X.upArrow) Z((I) => I > 0 ? I - 1 : FFA.length - 1);
        else if (X.downArrow) Z((I) => I < FFA.length - 1 ? I + 1 : 0);
        else if (X.return) {
            let I = FFA[G];
            B(I === "automatic" ? void 0 : I)
        }
    });
    let Y = FFA[G];
    return c$.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, c$.default.createElement(T, {
        flexDirection: "column"
    }, FFA.map((J, X) => {
        let I = X === G;
        return c$.default.createElement(T, {
            key: J,
            flexDirection: "row",
            gap: 1
        }, c$.default.createElement(C, {
            color: I ? "suggestion" : void 0
        }, I ? G1.pointer : " "), J === "automatic" ? c$.default.createElement(C, {
            bold: I
        }, "Automatic color") : c$.default.createElement(T, {
            gap: 1
        }, c$.default.createElement(C, {
            backgroundColor: Ro[J],
            color: "inverseText"
        }, " "), c$.default.createElement(C, {
            bold: I
        }, J.charAt(0).toUpperCase() + J.slice(1))))
    })), c$.default.createElement(T, {
        marginTop: 1
    }, c$.default.createElement(C, null, "Preview: "), Y === void 0 || Y === "automatic" ? c$.default.createElement(C, {
        inverse: !0,
        bold: !0
    }, " ", A, " ") : c$.default.createElement(C, {
        backgroundColor: Ro[Y],
        color: "inverseText",
        bold: !0
    }, " ", A, " ")))
}
