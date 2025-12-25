function T17(A, Q, B, G, Z, Y, J) {
    if (Y === "transcript") return !0;
    switch (A.type) {
        case "attachment":
        case "user":
        case "assistant": {
            let X = xkA(A);
            if (!X) return !0;
            if (Q.has(X)) return !1;
            if (G.has(X)) return !1;
            if (js2(X, "PostToolUse", J)) return !1;
            return vr2(Z, B)
        }
        case "system":
            return A.subtype !== "api_error";
        case "grouped_tool_use":
            return A.messages.every((I) => {
                let W = I.message.content[0];
                return W?.type === "tool_use" && B.has(W.id)
            });
        case "collapsed_read_search":
            return !1
    }
}
