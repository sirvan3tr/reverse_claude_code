function rx5(A) {
    let Q = new Map;
    if (!A || A.length === 0) return Q;
    let B = new Set,
        G = 0;
    for (let Z = A.length - 1; Z >= 0; Z--) {
        let Y = A[Z];
        if (Y?.type === "assistant" && !qJ1(Y)) G++;
        else if (Y?.type === "attachment" && Y.attachment.type === "task_progress") {
            let J = Y.attachment.taskId;
            if (!B.has(J)) Q.set(J, G), B.add(J)
        }
    }
    return Q
}
