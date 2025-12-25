function $Z7(A, Q) {
    if (A instanceof O0A) return {
        valid: !1,
        error: `Model '${Q}' not found`
    };
    if (A instanceof F9) {
        if (A instanceof L0A) return {
            valid: !1,
            error: "Authentication failed. Please check your API credentials."
        };
        if (A instanceof SC) return {
            valid: !1,
            error: "Network error. Please check your internet connection."
        };
        let G = A.error;
        if (G && typeof G === "object" && "type" in G && G.type === "not_found_error" && "message" in G && typeof G.message === "string" && G.message.includes("model:")) return {
            valid: !1,
            error: `Model '${Q}' not found`
        };
        return {
            valid: !1,
            error: `API error: ${A.message}`
        }
    }
    return {
        valid: !1,
        error: `Unable to validate model: ${A instanceof Error?A.message:String(A)}`
    }
}
