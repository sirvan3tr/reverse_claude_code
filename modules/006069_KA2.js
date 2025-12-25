var KA2 = O(() => {
    xK = class xK extends Error {
        constructor(A, Q) {
            super(A);
            this.errorUri = Q, this.name = this.constructor.name
        }
        toResponseObject() {
            let A = {
                error: this.errorCode,
                error_description: this.message
            };
            if (this.errorUri) A.error_uri = this.errorUri;
            return A
        }
        get errorCode() {
            return this.constructor.errorCode
        }
    };
    C81 = class C81 extends xK {};
    C81.errorCode = "invalid_request";
    BWA = class BWA extends xK {};
    BWA.errorCode = "invalid_client";
    GWA = class GWA extends xK {};
    GWA.errorCode = "invalid_grant";
    ZWA = class ZWA extends xK {};
    ZWA.errorCode = "unauthorized_client";
    $81 = class $81 extends xK {};
    $81.errorCode = "unsupported_grant_type";
    U81 = class U81 extends xK {};
    U81.errorCode = "invalid_scope";
    w81 = class w81 extends xK {};
    w81.errorCode = "access_denied";
    Pa = class Pa extends xK {};
    Pa.errorCode = "server_error";
    q81 = class q81 extends xK {};
    q81.errorCode = "temporarily_unavailable";
    N81 = class N81 extends xK {};
    N81.errorCode = "unsupported_response_type";
    L81 = class L81 extends xK {};
    L81.errorCode = "unsupported_token_type";
    O81 = class O81 extends xK {};
    O81.errorCode = "invalid_token";
    M81 = class M81 extends xK {};
    M81.errorCode = "method_not_allowed";
    R81 = class R81 extends xK {};
    R81.errorCode = "too_many_requests";
    YWA = class YWA extends xK {};
    YWA.errorCode = "invalid_client_metadata";
    _81 = class _81 extends xK {};
    _81.errorCode = "insufficient_scope";
    j81 = class j81 extends xK {};
    j81.errorCode = "invalid_target";
    WA2 = {
        [C81.errorCode]: C81,
        [BWA.errorCode]: BWA,
        [GWA.errorCode]: GWA,
        [ZWA.errorCode]: ZWA,
        [$81.errorCode]: $81,
        [U81.errorCode]: U81,
        [w81.errorCode]: w81,
        [Pa.errorCode]: Pa,
        [q81.errorCode]: q81,
        [N81.errorCode]: N81,
        [L81.errorCode]: L81,
        [O81.errorCode]: O81,
        [M81.errorCode]: M81,
        [R81.errorCode]: R81,
        [YWA.errorCode]: YWA,
        [_81.errorCode]: _81,
        [j81.errorCode]: j81
    }
});

