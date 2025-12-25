function TWA(A) {
    if (A.includes("@")) {
        let Q = A.split("@");
        return {
            name: Q[0] || "",
            marketplace: Q[1]
        }
    }
    return {
        name: A
    }
}

