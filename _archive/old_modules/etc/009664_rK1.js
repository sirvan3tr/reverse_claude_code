async function rK1(A) {
    let {
        input: Q,
        helpers: B,
        isLoading: G,
        mode: Z,
        commands: Y,
        onInputChange: J,
        setPastedContents: X,
        setIsLoading: I,
        setToolJSX: W,
        getToolUseContext: K,
        messages: V,
        mainLoopModel: H,
        pastedContents: D,
        ideSelection: F,
        setUserInputOnProcessing: E,
        setAbortController: z,
        onQuery: $,
        resetLoadingState: L,
        thinkingTokens: N,
        thinkingEnabled: M,
        setAppState: R,
        onBeforeQuery: j,
        onSideQuestion: P,
        isSideQuestionProcessing: b
    } = A, {
        setCursorOffset: S,
        clearBuffer: u,
        resetHistory: g
    } = B, s = Object.values(D).some((QA) => QA.type === "image");
    if (Q.trim() === "" && !s) return;
    let c = sW1(Q.trim());
    if (c.isBtw && P) {
        if (b || !c.question) return;
        J(""), S(0), u(), await P(c.question);
        return
    }
    if (["exit", "quit", ":q", ":q!", ":wq", ":wq!"].includes(Q.trim())) {
        if (Y.find((TA) => TA.name === "exit")) rK1({
            ...A,
            input: "/exit"
        });
        else Y07();
        return
    }
    let v = Q,
        d = XA1(Q),
        e = 0;
    for (let QA of d) {
        let TA = D[QA.id];
        if (TA && TA.type === "text") v = v.replace(QA.match, TA.content), e++
    }
    if (n("tengu_paste_text", {
            pastedTextCount: e
        }), G) {
        if (Z !== "prompt") return;
        let QA;
        if (s) QA = W07(v, D);
        else QA = v.trim();
        N$({
            value: QA,
            mode: "prompt"
        }, R), J(""), S(0), X({}), g(), u();
        return
    }
    Ae2(), await J07({
        input: v,
        mode: Z,
        messages: V,
        mainLoopModel: H,
        pastedContents: D,
        ideSelection: F,
        thinkingTokens: N,
        thinkingEnabled: M,
        querySource: A.querySource,
        commands: Y,
        isLoading: G,
        setIsLoading: I,
        setToolJSX: W,
        getToolUseContext: K,
        setUserInputOnProcessing: E,
        setAbortController: z,
        onQuery: $,
        resetLoadingState: L,
        setAppState: R,
        onBeforeQuery: j,
        resetHistory: g
    })
}
