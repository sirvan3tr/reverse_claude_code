function xvB(A) {
    if (A.refresh_on) {
        if (typeof A.refresh_on === "number") return A.refresh_on * 1000;
        if (typeof A.refresh_on === "string") {
            let Q = +A.refresh_on;
            if (!isNaN(Q)) return Q * 1000;
            let B = Date.parse(A.refresh_on);
            if (!isNaN(B)) return B
        }
        throw Error(`Failed to parse refresh_on from body. refresh_on="${A.refresh_on}"`)
    } else return
}
