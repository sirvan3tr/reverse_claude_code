function iY9({
    hookEventMetadata: A,
    totalHooksCount: Q,
    configDifference: B,
    restrictedByPolicy: G,
    onSelectEvent: Z,
    onCancel: Y
}) {
    let J = `${Q} hook${Q!==1?"s":""}`;
    return UJ.createElement(I6, {
        title: "Hooks",
        subtitle: J,
        onCancel: Y,
        borderDimColor: !1
    }, UJ.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, G && UJ.createElement(T, {
        flexDirection: "column"
    }, UJ.createElement(C, {
        color: "suggestion"
    }, G1.info, " Hooks Restricted by Policy"), UJ.createElement(C, {
        dimColor: !0
    }, "Only hooks from managed settings can run. User-defined hooks from ~/.claude/settings.json, .claude/settings.json, and .claude/settings.local.json are blocked.")), B && UJ.createElement(T, {
        flexDirection: "column"
    }, UJ.createElement(C, {
        color: "warning"
    }, G1.warning, " Settings Changed"), UJ.createElement(C, {
        dimColor: !0
    }, "Hook settings have been modified outside of this menu. Review the following changes carefully:"), UJ.createElement(C, {
        dimColor: !0
    }, B)), UJ.createElement(T, {
        flexDirection: "column"
    }, UJ.createElement(x0, {
        onChange: (X) => {
            if (X === "disable-all") Z("disable-all");
            else Z(X)
        },
        onCancel: Y,
        options: [...Object.entries(A).map(([X, I]) => ({
            label: `${X} - ${I.summary}`,
            value: X
        })), {
            label: UJ.createElement(C, {
                dimColor: !0
            }, "Disable all hooks"),
            value: "disable-all"
        }]
    }))))
}
