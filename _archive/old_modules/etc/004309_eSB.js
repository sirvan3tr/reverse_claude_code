function eSB(A) {
    return {
        error: A.error,
        errorDescription: A.error_description,
        correlationId: A.correlation_id,
        errorCodes: A.error_codes,
        timestamp: A.timestamp,
        traceId: A.trace_id
    }
}
