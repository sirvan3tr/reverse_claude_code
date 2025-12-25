function pM(A) {
    switch (A) {
        case "default":
            return "text";
        case "plan":
            return "planMode";
        case "delegate":
            return "delegateMode";
        case "acceptEdits":
            return "autoAccept";
        case "bypassPermissions":
            return "error";
        case "dontAsk":
            return "error"
    }
}
