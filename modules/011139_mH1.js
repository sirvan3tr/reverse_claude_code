function mH1(A) {
    switch (A) {
        case "flagSettings":
            throw Error(`Cannot get directory path for ${A} agents`);
        case "userSettings":
            return nd(vQ(), rb.AGENTS_DIR);
        case "projectSettings":
            return nd(t1(), rb.FOLDER_NAME, rb.AGENTS_DIR);
        case "policySettings":
            return nd(BL(), rb.FOLDER_NAME, rb.AGENTS_DIR);
        case "localSettings":
            return nd(t1(), rb.FOLDER_NAME, rb.AGENTS_DIR)
    }
}

