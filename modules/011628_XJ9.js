function XJ9(A) {
    switch (A) {
        case "userSettings":
            return "User settings (~/.claude/settings.json)";
        case "projectSettings":
            return "Project settings (.claude/settings.json)";
        case "localSettings":
            return "Local settings (.claude/settings.local.json)";
        case "pluginHook":
            return "Plugin hooks (~/.claude/plugins/*/hooks/hooks.json)";
        case "sessionHook":
            return "Session hooks (in-memory, temporary)";
        default:
            return A
    }
}

