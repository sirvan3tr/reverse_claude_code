function Rs5(A) {
    switch (A.type) {
        case "local_bash":
            return A.command;
        case "local_agent":
            return A.description;
        case "remote_agent":
            return A.title
    }
}
