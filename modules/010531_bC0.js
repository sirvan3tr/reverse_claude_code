function bC0(A) {
    return {
        type: "system",
        subtype: "local_command",
        content: A,
        level: "info",
        timestamp: new Date().toISOString(),
        uuid: U_(),
        isMeta: !1
    }
}

