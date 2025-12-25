function rY9(A) {
    switch (A) {
        case "userSettings":
            return "User";
        case "projectSettings":
            return "Project";
        case "localSettings":
            return "Local";
        case "pluginHook":
            return "Plugin";
        case "sessionHook":
            return "Session";
        default:
            return A
    }
}

