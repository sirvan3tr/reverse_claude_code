function wA1(A) {
    switch (A) {
        case "userSettings":
            return "user settings";
        case "projectSettings":
            return "shared project settings";
        case "localSettings":
            return "project local settings";
        case "flagSettings":
            return "command line arguments";
        case "policySettings":
            return "enterprise managed settings";
        case "cliArg":
            return "CLI argument";
        case "command":
            return "command configuration";
        case "session":
            return "current session"
    }
}

