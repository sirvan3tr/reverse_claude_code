async function gx5(A) {
    let Q = await A.getAppState(),
        B = [];
    if (A.nestedMemoryAttachmentTriggers && A.nestedMemoryAttachmentTriggers.size > 0) {
        for (let G of A.nestedMemoryAttachmentTriggers) {
            let Z = bj2(G, A, Q);
            B.push(...Z)
        }
        A.nestedMemoryAttachmentTriggers.clear()
    }
    return B
}

