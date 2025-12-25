function qd2({
    toolUseConfirm: A,
    onDone: Q,
    onReject: B
}) {
    let [G] = LQ();

    function Z(Y) {
        if (Y === "yes") rp(G.toolPermissionContext.mode, "plan"), Q(), A.onAllow({}, [{
            type: "setMode",
            mode: "plan",
            destination: "session"
        }]);
        else Q(), B(), A.onReject()
    }
    return Iq.default.createElement(WJ, {
        color: "planMode",
        title: "Enter plan mode?"
    }, Iq.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1,
        paddingX: 1
    }, Iq.default.createElement(C, null, "Claude wants to enter plan mode to explore and design an implementation approach."), Iq.default.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, Iq.default.createElement(C, {
        dimColor: !0
    }, "In plan mode, Claude will:"), Iq.default.createElement(C, {
        dimColor: !0
    }, " · Explore the codebase thoroughly"), Iq.default.createElement(C, {
        dimColor: !0
    }, " · Identify existing patterns"), Iq.default.createElement(C, {
        dimColor: !0
    }, " · Design an implementation strategy"), Iq.default.createElement(C, {
        dimColor: !0
    }, " · Present a plan for your approval")), Iq.default.createElement(T, {
        marginTop: 1
    }, Iq.default.createElement(C, {
        dimColor: !0
    }, "No code changes will be made until you approve the plan.")), Iq.default.createElement(T, {
        marginTop: 1
    }, Iq.default.createElement(x0, {
        options: [{
            label: "Yes, enter plan mode",
            value: "yes"
        }, {
            label: "No, start implementing now",
            value: "no"
        }],
        onChange: Z,
        onCancel: () => Z("no")
    }))))
}
