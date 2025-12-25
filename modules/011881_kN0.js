function kN0(A, Q) {
    let B = {
        ...A
    };
    return delete B[Q], B
}

