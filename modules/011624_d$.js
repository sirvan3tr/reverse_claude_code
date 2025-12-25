function d$(A) {
    if ("statusMessage" in A && A.statusMessage) return A.statusMessage;
    switch (A.type) {
        case "command":
            return A.command;
        case "prompt":
            return A.prompt;
        case "agent":
            return A.prompt([]);
        case "callback":
            return "callback";
        case "function":
            return "function"
    }
}

