function RH0(A) {
    let Q = Jz(A);
    if (!Q) return null;
    let B = rC(A);
    return Q4({
        type: "plan_file_reference",
        planFilePath: B,
        planContent: Q
    })
}

