class EV9 {
    debug(A, ...Q) {
        k(hD1(A, ...Q), {
            level: "debug"
        })
    }
    info(A, ...Q) {
        k(hD1(A, ...Q), {
            level: "info"
        })
    }
    warn(A, ...Q) {
        k(hD1(A, ...Q), {
            level: "warn"
        })
    }
    error(A, ...Q) {
        k(hD1(A, ...Q), {
            level: "error"
        })
    }
}
