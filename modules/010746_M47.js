function M47({
    scope: A,
    parsingErrors: Q,
    warnings: B
}) {
    let G = Q.length > 0,
        Z = B.length > 0;
    if (!G && !Z) return null;
    return CJ.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, CJ.default.createElement(T, null, (G || Z) && CJ.default.createElement(C, {
        color: G ? "error" : "warning"
    }, "[", G ? "Failed to parse" : "Contains warnings", "]", " "), CJ.default.createElement(C, null, r4A(A))), CJ.default.createElement(T, null, CJ.default.createElement(C, {
        dimColor: !0
    }, "Location: "), CJ.default.createElement(C, {
        dimColor: !0
    }, lL(A))), CJ.default.createElement(T, {
        marginLeft: 1,
        flexDirection: "column"
    }, Q.map((Y, J) => {
        let X = Y.mcpErrorMetadata?.serverName;
        return CJ.default.createElement(T, {
            key: `error-${J}`
        }, CJ.default.createElement(C, null, CJ.default.createElement(C, {
            dimColor: !0
        }, "└ "), CJ.default.createElement(C, {
            color: "error"
        }, "[Error]"), CJ.default.createElement(C, {
            dimColor: !0
        }, " ", X && `[${X}] `, Y.path && Y.path !== "" ? `${Y.path}: ` : "", Y.message)))
    }), B.map((Y, J) => {
        let X = Y.mcpErrorMetadata?.serverName;
        return CJ.default.createElement(T, {
            key: `warning-${J}`
        }, CJ.default.createElement(C, null, CJ.default.createElement(C, {
            dimColor: !0
        }, "└ "), CJ.default.createElement(C, {
            color: "warning"
        }, "[Warning]"), CJ.default.createElement(C, {
            dimColor: !0
        }, " ", X && `[${X}] `, Y.path && Y.path !== "" ? `${Y.path}: ` : "", Y.message)))
    })))
}

