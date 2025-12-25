function gk2({
    suggestions: A = [],
    onRejectFeedbackChange: Q,
    onAcceptFeedbackChange: B,
    yesInputMode: G = !1,
    noInputMode: Z = !1,
    acceptFeedbackEnabled: Y = !1
}) {
    let J = [];
    if (Y && G) J.push({
        type: "input",
        label: "Yes,",
        value: "yes",
        placeholder: "tell Claude what to do next",
        onChange: B,
        allowEmptySubmit: !0
    });
    else J.push({
        label: "Yes",
        value: "yes"
    });
    if (A.length > 0) {
        let X = rm5(A);
        if (X) J.push({
            label: X,
            value: "yes-apply-suggestions"
        })
    }
    if (Y && Z) J.push({
        type: "input",
        label: "No,",
        value: "no",
        placeholder: "tell Claude what to do differently",
        onChange: Q,
        allowEmptySubmit: !0
    });
    else if (Y) J.push({
        label: "No",
        value: "no"
    });
    else J.push({
        type: "input",
        label: "No",
        value: "no",
        placeholder: "Type here to tell Claude what to do differently",
        onChange: Q
    });
    return J
}
