function lIB(A) {
    if (A.nodeName === "ink-progress") {
        let Q = A.attributes.state;
        if (Q) return {
            state: Q,
            percentage: A.attributes.percentage
        }
    }
    for (let Q of A.childNodes)
        if ("nodeName" in Q && Q.nodeName !== "#text") {
            let B = lIB(Q);
            if (B) return B
        } return
}
