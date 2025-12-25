function jo(A) {
    if (A?.type === "assistant" && "usage" in A.message && !(A.message.content[0]?.type === "text" && nY0.has(A.message.content[0].text)) && A.message.model !== mKA) return A.message.usage;
    return
}

