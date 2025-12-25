function mw3(A) {
    return A.loginHint || A.idTokenClaims?.login_hint || null
}
