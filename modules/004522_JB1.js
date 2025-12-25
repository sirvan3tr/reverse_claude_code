function JB1(A) {
    if (A instanceof AbortSignal) return {
        abortSignal: A
    };
    if (A.aborted) return {
        abortSignal: AbortSignal.abort(A.reason)
    };
    let Q = new AbortController,
        B = !0;

    function G() {
        if (B) A.removeEventListener("abort", Z), B = !1
    }

    function Z() {
        Q.abort(A.reason), G()
    }
    return A.addEventListener("abort", Z), {
        abortSignal: Q.signal,
        cleanup: G
    }
}

