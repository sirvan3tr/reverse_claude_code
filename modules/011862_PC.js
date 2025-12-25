function PC(A) {
    switch (A) {
        case "userSettings":
            return qfA(HJA(A), "settings.json");
        case "projectSettings":
        case "localSettings":
            return qfA(HJA(A), VfA(A));
        case "policySettings":
            return fK9();
        case "flagSettings":
            return tF1()
    }
}

