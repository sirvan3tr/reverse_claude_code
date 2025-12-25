function EKA() {
    if (jk === "failed") return {
        status: "failed",
        error: W71 || Error("Initialization failed")
    };
    if (jk === "not-started") return {
        status: "not-started"
    };
    if (jk === "pending") return {
        status: "pending"
    };
    return {
        status: "success"
    }
}

