function vFB(A) {
    switch (A) {
        case "userSettings":
            return "User settings";
        case "projectSettings":
            return "Shared project settings";
        case "localSettings":
            return "Project local settings";
        case "flagSettings":
            return "Command line arguments";
        case "policySettings":
            return "Enterprise managed settings";
        case "cliArg":
            return "CLI argument";
        case "command":
            return "Command configuration";
        case "session":
            return "Current session"
    }
}

