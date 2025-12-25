function EJ0(A) {
    return typeof A === "object" && A !== null && "type" in A && A.type === "local_bash"
}

