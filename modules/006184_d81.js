function d81(A, Q) {
    switch (A) {
        case "toolResult":
            return "Plain text";
        case "structuredContent":
            return Q ? `JSON with schema: ${Q}` : "JSON";
        case "contentArray":
            return Q ? `JSON array with schema: ${Q}` : "JSON array"
    }
}

