function Qo8(A) {
    let Q = (A.seconds || 0) * 1000;
    return Q += (A.nanos || 0) / 1e6, new globalThis.Date(Q)
}

