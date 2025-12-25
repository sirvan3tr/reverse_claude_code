function gv2({
    filePath: A,
    toolPermissionContext: Q,
    operationType: B = "write",
    onRejectFeedbackChange: G,
    onAcceptFeedbackChange: Z,
    yesInputMode: Y = !1,
    noInputMode: J = !1,
    acceptFeedbackEnabled: X = !1
}) {
    let I = [];
    if (X && Y && Z) I.push({
        type: "input",
        label: "Yes,",
        value: "yes",
        placeholder: "tell Claude what to do next",
        onChange: Z,
        allowEmptySubmit: !0,
        option: {
            type: "accept-once"
        }
    });
    else I.push({
        label: "Yes",
        value: "yes",
        option: {
            type: "accept-once"
        }
    });
    let W = AS(A, Q),
        K;
    if (W)
        if (B === "read") K = "Yes, during this session";
        else K = Cb.default.createElement(C, null, "Yes, allow all edits during this session", " ", Cb.default.createElement(C, {
            bold: !0
        }, "(", jC.displayText, ")"));
    else {
        let V = Ah(A),
            H = Uu5(V) || "this directory";
        if (B === "read") K = Cb.default.createElement(C, null, "Yes, allow reading from ", Cb.default.createElement(C, {
            bold: !0
        }, H, "/"), " during this session");
        else K = Cb.default.createElement(C, null, "Yes, allow all edits in ", Cb.default.createElement(C, {
            bold: !0
        }, H, "/"), " during this session ", Cb.default.createElement(C, {
            bold: !0
        }, "(", jC.displayText, ")"))
    }
    if (I.push({
            label: K,
            value: "yes-session",
            option: {
                type: "accept-session"
            }
        }), X && J && G) I.push({
        type: "input",
        label: "No,",
        value: "no",
        placeholder: "tell Claude what to do differently",
        onChange: G,
        allowEmptySubmit: !0,
        option: {
            type: "reject"
        }
    });
    else if (X) I.push({
        label: "No",
        value: "no",
        option: {
            type: "reject"
        }
    });
    else if (G) I.push({
        type: "input",
        label: "No",
        value: "no",
        placeholder: "Type here to tell Claude what to do differently",
        onChange: G,
        option: {
            type: "reject"
        }
    });
    else I.push({
        label: Cb.default.createElement(C, null, "No, and tell Claude what to do differently ", Cb.default.createElement(C, {
            bold: !0
        }, "(esc)")),
        value: "no",
        option: {
            type: "reject"
        }
    });
    return I
}
