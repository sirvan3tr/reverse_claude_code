function SU1(A) {
    try {
        let Q = A.replace(/([^\\])\//g, "$1\\/");
        return new RegExp(Q)
    } catch (Q) {
        console.error(Q);
        return
    }
}

