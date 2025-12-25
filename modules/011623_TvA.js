function TvA(A, Q) {
    if (A.type !== Q.type) return !1;
    switch (A.type) {
        case "command":
            return Q.type === "command" && A.command === Q.command;
        case "prompt":
            return Q.type === "prompt" && A.prompt === Q.prompt;
        case "agent":
            return Q.type === "agent" && A.prompt === Q.prompt;
        case "function":
            return !1
    }
}

