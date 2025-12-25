function _A7(A) {
    switch (A) {
        case "completed":
            return "success";
        case "failed":
            return "error";
        case "killed":
            return "warning";
        default:
            return "text"
    }
}

