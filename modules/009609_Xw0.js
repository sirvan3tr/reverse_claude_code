function Xw0(A, Q, B, G, Z, Y, J) {
    let X = Y.type === "hook",
        I = X ? "hook" : Y.type,
        W = J !== void 0 ? Date.now() - J : void 0;
    if (X) n("tengu_tool_use_rejected_in_prompt", {
        messageID: G,
        toolName: A.name,
        sandboxEnabled: _B.isSandboxingEnabled(),
        isHook: !0,
        ...W !== void 0 && {
            waiting_for_user_permission_ms: W
        }
    });
    else {
        let K = Y.type === "user_reject" ? Y.hasFeedback : !1;
        n("tengu_tool_use_rejected_in_prompt", {
            messageID: G,
            toolName: A.name,
            sandboxEnabled: _B.isSandboxingEnabled(),
            hasFeedback: K,
            ...W !== void 0 && {
                waiting_for_user_permission_ms: W
            }
        })
    }
    if (mK1(A.name)) {
        let K = pK1(A, Q, "reject", I);
        TEA()?.add(1, K)
    }
    dK1(B, Z, "reject", I), cK1(A.name, "reject", I)
}

