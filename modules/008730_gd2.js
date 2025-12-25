function gd2() {
    let [A, Q] = tr.useReducer(xa5, ya5), B = tr.useCallback(() => {
        Q({
            type: "next-question"
        })
    }, []), G = tr.useCallback(() => {
        Q({
            type: "prev-question"
        })
    }, []), Z = tr.useCallback((X, I, W) => {
        Q({
            type: "update-question-state",
            questionText: X,
            updates: I,
            isMultiSelect: W
        })
    }, []), Y = tr.useCallback((X, I, W = !0) => {
        Q({
            type: "set-answer",
            questionText: X,
            answer: I,
            shouldAdvance: W
        })
    }, []), J = tr.useCallback((X) => {
        Q({
            type: "set-text-input-mode",
            isInInput: X
        })
    }, []);
    return {
        currentQuestionIndex: A.currentQuestionIndex,
        answers: A.answers,
        questionStates: A.questionStates,
        isInTextInput: A.isInTextInput,
        nextQuestion: B,
        prevQuestion: G,
        updateQuestionState: Z,
        setAnswer: Y,
        setTextInputMode: J
    }
}
