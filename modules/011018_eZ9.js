function eZ9(A) {
    switch (A) {
        case "policySettings":
            return KFA(BL(), ".claude", "skills");
        case "userSettings":
            return KFA(vQ(), "skills");
        case "projectSettings":
            return ".claude/skills";
        case "plugin":
            return "plugin";
        default:
            return ""
    }
}

