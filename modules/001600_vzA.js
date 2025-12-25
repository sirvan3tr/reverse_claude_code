function vzA(A) {
    let Q = /^([-+\w]{1,25})(:?\/\/|:)/.exec(A);
    return Q && Q[1] || ""
}

