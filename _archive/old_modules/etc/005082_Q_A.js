var Q_A, Tj3 = "1.0",
    n21 = (A, Q = GB1 ? "Node" : "Browser") => (B, G, Z) => {
        if (Z) return;
        switch (B) {
            case iN.LogLevel.Error:
                A.info(`MSAL ${Q} V2 error: ${G}`);
                return;
            case iN.LogLevel.Info:
                A.info(`MSAL ${Q} V2 info message: ${G}`);
                return;
            case iN.LogLevel.Verbose:
                A.info(`MSAL ${Q} V2 verbose message: ${G}`);
                return;
            case iN.LogLevel.Warning:
                A.info(`MSAL ${Q} V2 warning: ${G}`);
                return
        }
    };
