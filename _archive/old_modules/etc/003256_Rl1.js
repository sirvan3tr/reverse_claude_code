function Rl1({
    error: A
}) {
    let Q = A.stack ? A.stack.split(`
`).slice(1) : void 0,
        B = Q ? LWB.parseLine(Q[0]) : void 0,
        G = NWB(B?.file),
        Z, Y = 0;
    if (G && B?.line && YeA.existsSync(G)) {
        let J = YeA.readFileSync(G, "utf8");
        if (Z = HWB(J, B.line), Z)
            for (let {
                    line: X
                }
                of Z) Y = Math.max(Y, String(X).length)
    }
    return qK.default.createElement(lU, {
        flexDirection: "column",
        padding: 1
    }, qK.default.createElement(lU, null, qK.default.createElement(C, {
        backgroundColor: "error",
        color: "text"
    }, " ", "ERROR", " "), qK.default.createElement(C, null, " ", A.message)), B && G && qK.default.createElement(lU, {
        marginTop: 1
    }, qK.default.createElement(C, {
        dimColor: !0
    }, G, ":", B.line, ":", B.column)), B && Z && qK.default.createElement(lU, {
        marginTop: 1,
        flexDirection: "column"
    }, Z.map(({
        line: J,
        value: X
    }) => qK.default.createElement(lU, {
        key: J
    }, qK.default.createElement(lU, {
        width: Y + 1
    }, qK.default.createElement(C, {
        dimColor: J !== B.line,
        backgroundColor: J === B.line ? "error" : void 0,
        color: J === B.line ? "text" : void 0
    }, String(J).padStart(Y, " "), ":")), qK.default.createElement(C, {
        key: J,
        backgroundColor: J === B.line ? "error" : void 0,
        color: J === B.line ? "text" : void 0
    }, " " + X)))), A.stack && qK.default.createElement(lU, {
        marginTop: 1,
        flexDirection: "column"
    }, A.stack.split(`
`).slice(1).map((J) => {
        let X = LWB.parseLine(J);
        if (!X) return qK.default.createElement(lU, {
            key: J
        }, qK.default.createElement(C, {
            dimColor: !0
        }, "- "), qK.default.createElement(C, {
            dimColor: !0,
            bold: !0
        }, J));
        return qK.default.createElement(lU, {
            key: J
        }, qK.default.createElement(C, {
            dimColor: !0
        }, "- "), qK.default.createElement(C, {
            dimColor: !0,
            bold: !0
        }, X.function), qK.default.createElement(C, {
            dimColor: !0
        }, " ", "(", NWB(X.file) ?? "", ":", X.line, ":", X.column, ")"))
    })))
}
