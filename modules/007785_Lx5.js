function Lx5(A) {
    if (!A) return [];
    return A.filter((Q) => Q.mode === "prompt").map((Q) => ({
        type: "queued_command",
        prompt: Q.value,
        source_uuid: Q.uuid
    }))
}

