function Gt8(A) {
    for (let Q = 2; Q < A.length; Q++) {
        let B = A.charCodeAt(Q);
        if (B === Bt8) return Q;
        if (B === Qt8) continue;
        if (B >= es8 && B <= At8) continue;
        break
    }
    return -1
}

