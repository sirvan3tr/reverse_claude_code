function qE0(A) {
    let Q = wE0(A);
    if (Q !== null) return {
        type: "prefix",
        prefix: Q
    };
    else return {
        type: "exact",
        command: A
    }
}

