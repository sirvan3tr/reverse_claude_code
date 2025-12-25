function nd2({
    toolUseConfirm: A,
    toolUseContext: Q,
    onDone: B,
    onReject: G,
    verbose: Z,
    workerBadge: Y
}) {
    x1((I, W) => {
        if (W.ctrl && I === "c") B(), G(), A.onReject()
    });
    let J = ka5(A);
    dX1(J, "permission_prompt");
    let X = va5(A.tool);
    return uC0.createElement(X, {
        toolUseContext: Q,
        toolUseConfirm: A,
        onDone: B,
        onReject: G,
        verbose: Z,
        workerBadge: Y
    })
}
