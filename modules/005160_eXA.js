function eXA(A, Q) {
    if (!A.match(/^[0-9a-zA-Z-_.:/]+$/)) {
        let B = Error("Invalid scope was specified by the user or calling client");
        throw Q.getToken.info(UG(A, B)), B
    }
}

