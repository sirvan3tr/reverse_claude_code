function fI5(A) {
    if (A.type === "assistant") return {
        type: A.type,
        message: A.message,
        uuid: QJ2(),
        timestamp: new Date().toISOString(),
        requestId: void 0
    };
    else if (A.type === "user") return {
        type: A.type,
        message: A.message,
        uuid: QJ2(),
        timestamp: new Date().toISOString()
    };
    return
}
