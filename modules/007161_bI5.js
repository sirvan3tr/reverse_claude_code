function bI5(A) {
    if (A.type !== "attachment") return A;
    let Q = A.attachment;
    if (Q.type === "new_file") return {
        ...A,
        attachment: {
            ...Q,
            type: "file"
        }
    };
    if (Q.type === "new_directory") return {
        ...A,
        attachment: {
            ...Q,
            type: "directory"
        }
    };
    return A
}

