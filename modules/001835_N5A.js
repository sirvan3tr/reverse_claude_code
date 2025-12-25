var N5A = U((d6Q) => {
    Object.defineProperty(d6Q, "__esModule", {
        value: !0
    });
    d6Q.SpanStatus = void 0;
    (function(A) {
        A.Ok = "ok";
        let B = "deadline_exceeded";
        A.DeadlineExceeded = B;
        let G = "unauthenticated";
        A.Unauthenticated = G;
        let Z = "permission_denied";
        A.PermissionDenied = Z;
        let Y = "not_found";
        A.NotFound = Y;
        let J = "resource_exhausted";
        A.ResourceExhausted = J;
        let X = "invalid_argument";
        A.InvalidArgument = X;
        let I = "unimplemented";
        A.Unimplemented = I;
        let W = "unavailable";
        A.Unavailable = W;
        let K = "internal_error";
        A.InternalError = K;
        let V = "unknown_error";
        A.UnknownError = V;
        let H = "cancelled";
        A.Cancelled = H;
        let D = "already_exists";
        A.AlreadyExists = D;
        let F = "failed_precondition";
        A.FailedPrecondition = F;
        let E = "aborted";
        A.Aborted = E;
        let z = "out_of_range";
        A.OutOfRange = z;
        let $ = "data_loss";
        A.DataLoss = $
    })(d6Q.SpanStatus || (d6Q.SpanStatus = {}));

    function sN1(A) {
        if (A < 400 && A >= 100) return "ok";
        if (A >= 400 && A < 500) switch (A) {
            case 401:
                return "unauthenticated";
            case 403:
                return "permission_denied";
            case 404:
                return "not_found";
            case 409:
                return "already_exists";
            case 413:
                return "failed_precondition";
            case 429:
                return "resource_exhausted";
            default:
                return "invalid_argument"
        }
        if (A >= 500 && A < 600) switch (A) {
            case 501:
                return "unimplemented";
            case 503:
                return "unavailable";
            case 504:
                return "deadline_exceeded";
            default:
                return "internal_error"
        }
        return "unknown_error"
    }
    var $W4 = sN1;

    function UW4(A, Q) {
        A.setTag("http.status_code", String(Q)), A.setData("http.response.status_code", Q);
        let B = sN1(Q);
        if (B !== "unknown_error") A.setStatus(B)
    }
    d6Q.getSpanStatusFromHttpCode = sN1;
    d6Q.setHttpStatus = UW4;
    d6Q.spanStatusfromHttpCode = $W4
});
