function VfA(A) {
    switch (A) {
        case "projectSettings":
            return qfA(".claude", "settings.json");
        case "localSettings":
            return qfA(".claude", "settings.local.json")
    }
}

