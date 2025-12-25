function a21(A) {
    switch (A) {
        case "error":
            return iN.LogLevel.Error;
        case "info":
            return iN.LogLevel.Info;
        case "verbose":
            return iN.LogLevel.Verbose;
        case "warning":
            return iN.LogLevel.Warning;
        default:
            return iN.LogLevel.Info
    }
}

