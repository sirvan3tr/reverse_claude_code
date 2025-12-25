function Ya(A) {
    return typeof A === "object" && A !== null && "type" in A && A.type === "tool_reference"
}
