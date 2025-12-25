function tSB(A, Q, B = ZR) {
    let G = Q ? `${Q.fullTitle} ${A}` : A;

    function Z(I) {
        B.info(`${G} =>`, I)
    }

    function Y(I) {
        B.warning(`${G} =>`, I)
    }

    function J(I) {
        B.verbose(`${G} =>`, I)
    }

    function X(I) {
        B.error(`${G} =>`, I)
    }
    return {
        title: A,
        fullTitle: G,
        info: Z,
        warning: Y,
        verbose: J,
        error: X
    }
}

