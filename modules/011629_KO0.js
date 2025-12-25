function KO0(A) {
    switch (A) {
        case "userSettings":
            return "User Settings";
        case "projectSettings":
            return "Project Settings";
        case "localSettings":
            return "Local Settings";
        case "pluginHook":
            return "Plugin Hooks";
        case "sessionHook":
            return "Session Hooks";
        default:
            return A
    }
}

