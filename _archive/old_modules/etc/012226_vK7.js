function vK7(A) {
    switch (A) {
        case "network":
            return j4.default.createElement(T, {
                marginY: 1,
                flexDirection: "column"
            }, j4.default.createElement(C, {
                dimColor: !0
            }, "Check your internet connection"));
        case "auth":
            return j4.default.createElement(T, {
                marginY: 1,
                flexDirection: "column"
            }, j4.default.createElement(C, {
                dimColor: !0
            }, "Teleport requires a Claude account"), j4.default.createElement(C, {
                dimColor: !0
            }, "Run ", j4.default.createElement(C, {
                bold: !0
            }, "/login"), ' and select "Claude account with subscription"'));
        case "api":
            return j4.default.createElement(T, {
                marginY: 1,
                flexDirection: "column"
            }, j4.default.createElement(C, {
                dimColor: !0
            }, "Sorry, Claude encountered an error"));
        case "other":
            return j4.default.createElement(T, {
                marginY: 1,
                flexDirection: "row"
            }, j4.default.createElement(C, {
                dimColor: !0
            }, "Sorry, Claude Code encountered an error"))
    }
}
