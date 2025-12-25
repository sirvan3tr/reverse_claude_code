function HxB(A) {
    if (A.readable === !1) return Promise.resolve();
    return new Promise((Q) => {
        let B = () => {
            Q(), A.removeListener("close", B), A.removeListener("end", B), A.removeListener("error", B)
        };
        A.on("close", B), A.on("end", B), A.on("error", B)
    })
}

