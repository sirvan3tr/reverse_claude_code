function tV1({
    ruleValue: A
}) {
    switch (A.toolName) {
        case M9.name:
            if (A.ruleContent)
                if (A.ruleContent.endsWith(":*")) return f$.createElement(C, {
                    dimColor: !0
                }, "Any Bash command starting with", " ", f$.createElement(C, {
                    bold: !0
                }, A.ruleContent.slice(0, -2)));
                else return f$.createElement(C, {
                    dimColor: !0
                }, "The Bash command ", f$.createElement(C, {
                    bold: !0
                }, A.ruleContent));
            else return f$.createElement(C, {
                dimColor: !0
            }, "Any Bash command");
        default:
            if (!A.ruleContent) return f$.createElement(C, {
                dimColor: !0
            }, "Any use of the ", f$.createElement(C, {
                bold: !0
            }, A.toolName), " tool");
            else return null
    }
}
