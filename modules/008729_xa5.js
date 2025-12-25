function xa5(A, Q) {
    switch (Q.type) {
        case "next-question":
            return {
                ...A, currentQuestionIndex: A.currentQuestionIndex + 1, isInTextInput: !1
            };
        case "prev-question":
            return {
                ...A, currentQuestionIndex: Math.max(0, A.currentQuestionIndex - 1), isInTextInput: !1
            };
        case "update-question-state": {
            let B = A.questionStates[Q.questionText],
                G = {
                    selectedValue: Q.updates.selectedValue ?? B?.selectedValue ?? (Q.isMultiSelect ? [] : void 0),
                    textInputValue: Q.updates.textInputValue ?? B?.textInputValue ?? ""
                };
            return {
                ...A,
                questionStates: {
                    ...A.questionStates,
                    [Q.questionText]: G
                }
            }
        }
        case "set-answer": {
            let B = {
                ...A,
                answers: {
                    ...A.answers,
                    [Q.questionText]: Q.answer
                }
            };
            if (Q.shouldAdvance) return {
                ...B,
                currentQuestionIndex: B.currentQuestionIndex + 1,
                isInTextInput: !1
            };
            return B
        }
        case "set-text-input-mode":
            return {
                ...A, isInTextInput: Q.isInInput
            }
    }
}

