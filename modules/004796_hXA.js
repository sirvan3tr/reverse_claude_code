function hXA(A, Q, B) {
    A.authorization_endpoint = Q.authorization_endpoint, A.token_endpoint = Q.token_endpoint, A.end_session_endpoint = Q.end_session_endpoint, A.issuer = Q.issuer, A.endpointsFromNetwork = B, A.jwks_uri = Q.jwks_uri
}

