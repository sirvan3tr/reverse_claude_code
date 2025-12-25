function Cv2({
    toolUseID: A,
    parentToolUseID: Q,
    data: B
}) {
    return {
        type: "progress",
        data: B,
        toolUseID: A,
        parentToolUseID: Q,
        uuid: U_(),
        timestamp: new Date().toISOString()
    }
}

