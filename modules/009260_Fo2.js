function Fo2({
    param: {
        text: A
    },
    addMargin: Q,
    shouldShowDot: B,
    onOpenRateLimitOptions: G
}) {
    if (RX1(A)) return null;
    if (ZY2(A)) return J7.default.createElement(Ho2, {
        text: A,
        onOpenRateLimitOptions: G
    });
    switch (A) {
        case v2A:
            return null;
        case uKA: {
            let Z = K4A("warning") ?? "Run /compact to compact & continue";
            return J7.default.createElement(k0, {
                height: 1
            }, J7.default.createElement(C, {
                color: "error"
            }, "Context low · ", Z))
        }
        case b71:
            return J7.default.createElement(k0, {
                height: 1
            }, J7.default.createElement(C, {
                color: "error"
            }, "Credit balance too low · Add funds: https://console.anthropic.com/settings/billing"));
        case f71:
            return J7.default.createElement(NA7, null);
        case h71:
            return J7.default.createElement(k0, {
                height: 1
            }, J7.default.createElement(C, {
                color: "error"
            }, h71));
        case g71:
            return J7.default.createElement(k0, {
                height: 1
            }, J7.default.createElement(C, {
                color: "error"
            }, g71));
        case u71:
            return J7.default.createElement(k0, {
                height: 1
            }, J7.default.createElement(C, {
                color: "error"
            }, u71, process.env.API_TIMEOUT_MS && J7.default.createElement(J7.default.Fragment, null, " ", "(API_TIMEOUT_MS=", process.env.API_TIMEOUT_MS, "ms, try increasing it)")));
        case y2A:
            return J7.default.createElement(k0, null, J7.default.createElement(T, {
                flexDirection: "column",
                gap: 1
            }, J7.default.createElement(C, {
                color: "error"
            }, "We are experiencing high demand for Opus 4."), J7.default.createElement(C, null, "To continue immediately, use /model to switch to", " ", wC(CM()), " and continue coding.")));
        case JyA:
            return J7.default.createElement(k0, {
                height: 1
            }, J7.default.createElement(tv, null));
        default:
            if (A.startsWith(SV)) return J7.default.createElement(k0, null, J7.default.createElement(C, {
                color: "error"
            }, A === SV ? `${SV}: Please wait a moment and try again.` : A));
            return J7.default.createElement(T, {
                alignItems: "flex-start",
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: Q ? 1 : 0,
                width: "100%"
            }, J7.default.createElement(T, {
                flexDirection: "row"
            }, B && J7.default.createElement(T, {
                minWidth: 2
            }, J7.default.createElement(C, {
                color: "text"
            }, yX)), J7.default.createElement(gk, null, J7.default.createElement(T, {
                flexDirection: "column"
            }, J7.default.createElement(T$, null, A)))))
    }
}
