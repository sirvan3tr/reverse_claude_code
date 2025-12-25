function Rl2(A, Q) {
    let B = Q && null?.isTeamLead(Q);
    switch (A.mode) {
        case "default":
            return "acceptEdits";
        case "acceptEdits":
            return "plan";
        case "plan":
            if (B) return "delegate";
            return A.isBypassPermissionsModeAvailable ? "bypassPermissions" : "default";
        case "delegate":
            return A.isBypassPermissionsModeAvailable ? "bypassPermissions" : "default";
        case "bypassPermissions":
            return "default";
        case "dontAsk":
            return "default"
    }
}

