function e17(A) {
    switch (A.type) {
        case "hook":
            return "hook";
        case "user":
            return A.permanent ? "user_permanent" : "user_temporary"
    }
}

