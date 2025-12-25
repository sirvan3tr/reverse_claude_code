function rA7(A) {
    switch (A) {
        case "running":
        case "pending":
            return "background";
        case "completed":
            return "success";
        case "failed":
        case "killed":
            return "error";
        default:
            return "background"
    }
}

