function bx(A, Q, B) {
    let G = B.config.validateStatus;
    if (!B.status || !G || G(B.status)) A(B);
    else Q(new Y2("Request failed with status code " + B.status, [Y2.ERR_BAD_REQUEST, Y2.ERR_BAD_RESPONSE][Math.floor(B.status / 100) - 4], B.config, B.request, B))
}
