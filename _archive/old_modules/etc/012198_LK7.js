function LK7(A, Q) {
    let B;
    if (typeof A === "string")
        if (A.trim() !== "") B = NF0([JSON.stringify({
            type: "user",
            session_id: "",
            message: {
                role: "user",
                content: A
            },
            parent_tool_use_id: null
        })]);
        else B = NF0([]);
    else B = A;
    return Q.sdkUrl ? new OR0(Q.sdkUrl, B, Q.replayUserMessages) : new ffA(B, Q.replayUserMessages)
}
