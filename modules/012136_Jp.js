function Jp({
    newState: A,
    oldState: Q
}) {
    if (A.mainLoopModel !== Q.mainLoopModel && A.mainLoopModel === null) nB("userSettings", {
        model: void 0
    }), ut(null);
    if (A.mainLoopModel !== Q.mainLoopModel && A.mainLoopModel !== null) nB("userSettings", {
        model: A.mainLoopModel
    }), ut(A.mainLoopModel);
    if (A.showExpandedTodos !== Q.showExpandedTodos && b1().showExpandedTodos !== A.showExpandedTodos) {
        let B = A.showExpandedTodos;
        d0((G) => ({
            ...G,
            showExpandedTodos: B
        }))
    }
    if (Q !== null && A.todos !== Q.todos)
        for (let B in A.todos) dKA(A.todos[B], B);
    if (A.verbose !== Q.verbose && b1().verbose !== A.verbose) {
        let B = A.verbose;
        d0((G) => ({
            ...G,
            verbose: B
        }))
    }
    if (A.feedbackSurvey.timeLastShown !== Q.feedbackSurvey.timeLastShown && A.feedbackSurvey.timeLastShown !== null) {
        let B = A.feedbackSurvey.timeLastShown;
        d0((G) => ({
            ...G,
            feedbackSurveyState: {
                lastShownTime: B
            }
        }))
    }
    if (yY() && A.mcp !== Q.mcp) {
        if (RK9(A.mcp.clients, A.mcp.tools, A.mcp.resources), is()) F6A()
    }
    if (A.settings !== Q.settings) try {
        if (GsA(), ZsA(), A.settings.env !== Q.settings.env) C6A()
    } catch (B) {
        t(B instanceof Error ? B : Error(`Failed to apply settings changes: ${B}`))
    }
}
