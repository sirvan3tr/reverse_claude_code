var IxA = U((sC2) => {
    Object.defineProperty(sC2, "__esModule", {
        value: !0
    });
    sC2.restrictControlPlaneStatusCode = ZN5;
    var Ab = E3(),
        GN5 = [Ab.Status.OK, Ab.Status.INVALID_ARGUMENT, Ab.Status.NOT_FOUND, Ab.Status.ALREADY_EXISTS, Ab.Status.FAILED_PRECONDITION, Ab.Status.ABORTED, Ab.Status.OUT_OF_RANGE, Ab.Status.DATA_LOSS];

    function ZN5(A, Q) {
        if (GN5.includes(A)) return {
            code: Ab.Status.INTERNAL,
            details: `Invalid status from control plane: ${A} ${Ab.Status[A]} ${Q}`
        };
        else return {
            code: A,
            details: Q
        }
    }
});
