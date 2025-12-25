function gw3(A) {
    let B = A.error_uri?.lastIndexOf("code=");
    return B && B >= 0 ? A.error_uri?.substring(B + 5) : void 0
}

