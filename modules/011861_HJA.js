function HJA(A) {
    switch (A) {
        case "userSettings":
            return UfA(vQ());
        case "policySettings":
        case "projectSettings":
        case "localSettings":
            return UfA(nQ());
        case "flagSettings": {
            let Q = tF1();
            return Q ? bK9(UfA(Q)) : UfA(nQ())
        }
    }
}

