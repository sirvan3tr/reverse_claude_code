function ld2({
    toolUseConfirm: A,
    onDone: Q,
    onReject: B
}) {
    let G = hC0.safeParse(A.input),
        Z = G.success ? G.data.questions || [] : [],
        Y = gd2(),
        {
            currentQuestionIndex: J,
            answers: X,
            questionStates: I,
            isInTextInput: W,
            nextQuestion: K,
            prevQuestion: V,
            updateQuestionState: H,
            setAnswer: D,
            setTextInputMode: F
        } = Y,
        E = J < (Z?.length || 0) ? Z?.[J] : null,
        z = J === (Z?.length || 0),
        $ = Z?.every((P) => P?.question && !!X[P.question]) ?? !1,
        L = Z.length === 1 && !Z[0]?.multiSelect,
        N = J4A.useCallback(() => {
            Q(), B(), A.onReject()
        }, [Q, B, A]),
        M = J4A.useCallback((P) => {
            let b = {
                ...A.input,
                answers: P
            };
            Q(), A.onAllow(b, [])
        }, [A, Q]),
        R = J4A.useCallback((P, b, S, u = !0) => {
            let g, s = Array.isArray(b);
            if (s) g = b.join(", ");
            else g = S || b;
            let c = Z.length === 1;
            if (!s && c && u) {
                let v = {
                    ...X,
                    [P]: g
                };
                M(v);
                return
            }
            D(P, g, u)
        }, [D, Z.length, X, M]);

    function j(P) {
        if (P === "cancel") {
            N();
            return
        }
        if (P === "submit") M(X)
    }
    if (x1((P, b) => {
            if (W && !z) return;
            if (b.return) return;
            if ((b.leftArrow || b.shift && b.tab) && J > 0) V();
            let S = L ? (Z?.length || 1) - 1 : Z?.length || 0;
            if ((b.rightArrow || b.tab && !b.shift) && J < S) K()
        }), E) return J4A.default.createElement(md2, {
        question: E,
        questions: Z,
        currentQuestionIndex: J,
        answers: X,
        questionStates: I,
        hideSubmitTab: L,
        onUpdateQuestionState: H,
        onAnswer: R,
        onTextInputFocus: F,
        onCancel: N,
        onSubmit: K
    });
    if (z) return J4A.default.createElement(pd2, {
        questions: Z,
        currentQuestionIndex: J,
        answers: X,
        allQuestionsAnswered: $,
        permissionResult: A.permissionResult,
        onFinalResponse: j
    });
    return null
}
