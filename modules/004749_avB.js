function avB(A, Q) {
    let B;
    if (!A) B = {};
    else try {
        B = JSON.parse(A)
    } catch (G) {
        throw zZ(un)
    }
    if (Q && Q.length > 0) {
        if (!B.hasOwnProperty(e0A.ACCESS_TOKEN)) B[e0A.ACCESS_TOKEN] = {};
        B[e0A.ACCESS_TOKEN][e0A.XMS_CC] = {
            values: Q
        }
    }
    return JSON.stringify(B)
}

