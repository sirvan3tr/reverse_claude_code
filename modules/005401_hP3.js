function hP3(A) {
    let Q = 0;
    for (let B in A)
        if (Object.prototype.hasOwnProperty.call(A, B)) Q++;
    return Q
}

