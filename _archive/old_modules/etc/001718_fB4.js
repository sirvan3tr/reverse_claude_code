function fB4(A) {
    switch (typeof A) {
        case "boolean":
            return "boolean";
        case "number":
            return "number";
        case "string":
            return "string";
        case "object": {
            if (!A) return "null";
            else if (Array.isArray(A)) return "array";
            return "object"
        }
        default:
            return "null"
    }
}
