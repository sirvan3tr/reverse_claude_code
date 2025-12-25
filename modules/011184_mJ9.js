function mJ9(A, Q, B) {
    let G = [],
        Z = [];
    if (!A.agentType) G.push("Agent type is required");
    else {
        let J = qO0(A.agentType);
        if (J) G.push(J);
        let X = B.find((I) => I.agentType === A.agentType && I.source !== A.source);
        if (X) G.push(`Agent type "${A.agentType}" already exists in ${DFA(X.source)}`)
    }
    if (!A.whenToUse) G.push("Description (description) is required");
    else if (A.whenToUse.length < 10) Z.push("Description should be more descriptive (at least 10 characters)");
    else if (A.whenToUse.length > 5000) Z.push("Description is very long (over 5000 characters)");
    if (A.tools !== void 0 && !Array.isArray(A.tools)) G.push("Tools must be an array");
    else {
        if (A.tools === void 0) Z.push("Agent has access to all tools");
        else if (A.tools.length === 0) Z.push("No tools selected - agent will have very limited capabilities");
        let J = Sr(A, Q, !1);
        if (J.invalidTools.length > 0) G.push(`Invalid tools: ${J.invalidTools.join(", ")}`)
    }
    let Y = A.getSystemPrompt();
    if (!Y) G.push("System prompt is required");
    else if (Y.length < 20) G.push("System prompt is too short (minimum 20 characters)");
    else if (Y.length > 1e4) Z.push("System prompt is very long (over 10,000 characters)");
    return {
        isValid: G.length === 0,
        errors: G,
        warnings: Z
    }
}
