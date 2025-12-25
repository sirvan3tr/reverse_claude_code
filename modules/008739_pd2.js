function pd2({
    questions: A,
    currentQuestionIndex: Q,
    answers: B,
    allQuestionsAnswered: G,
    permissionResult: Z,
    onFinalResponse: Y
}) {
    return UD.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, UD.default.createElement($8, {
        dividerColor: "inactive"
    }), UD.default.createElement(T, {
        flexDirection: "column",
        borderTop: !0,
        borderColor: "inactive",
        paddingTop: 0
    }, UD.default.createElement(ZW1, {
        questions: A,
        currentQuestionIndex: Q,
        answers: B
    }), UD.default.createElement(aVA, {
        title: "Review your answers",
        color: "text"
    }), UD.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, !G && UD.default.createElement(T, {
        marginBottom: 1
    }, UD.default.createElement(C, {
        color: "warning"
    }, G1.warning, " You have not answered all questions")), Object.keys(B).length > 0 && UD.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, A.filter((J) => J?.question && B[J.question]).map((J) => {
        let X = B[J?.question];
        return UD.default.createElement(T, {
            key: J?.question || "answer",
            flexDirection: "column",
            marginLeft: 1
        }, UD.default.createElement(C, null, G1.bullet, " ", J?.question || "Question"), UD.default.createElement(T, {
            marginLeft: 2
        }, UD.default.createElement(C, {
            color: "success"
        }, G1.arrowRight, " ", X)))
    })), UD.default.createElement(Gq, {
        permissionResult: Z,
        toolType: "tool"
    }), UD.default.createElement(C, {
        color: "inactive"
    }, "Ready to submit your answers?"), UD.default.createElement(T, {
        marginTop: 1
    }, UD.default.createElement(x0, {
        options: [{
            type: "text",
            label: "Submit answers",
            value: "submit"
        }, {
            type: "text",
            label: "Cancel",
            value: "cancel"
        }],
        onChange: (J) => Y(J),
        onCancel: () => Y("cancel")
    })))))
}
