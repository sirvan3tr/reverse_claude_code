var LY, Fn, VX3 = async (A, Q) => {
    let B = LY.map({}),
        G = A.body,
        Z = LY.take(G, {
            message: LY.expectString
        });
    Object.assign(B, Z);
    let Y = new Fn.InternalServerException({
        $metadata: P01(A),
        ...B
    });
    return LY.decorateServiceException(Y, A.body)
}, HX3 = async (A, Q) => {
    let B = LY.map({}),
        G = A.body,
        Z = LY.take(G, {
            message: LY.expectString,
            originalMessage: LY.expectString,
            originalStatusCode: LY.expectInt32
        });
    Object.assign(B, Z);
    let Y = new Fn.ModelStreamErrorException({
        $metadata: P01(A),
        ...B
    });
    return LY.decorateServiceException(Y, A.body)
}, DX3 = async (A, Q) => {
    let B = LY.map({}),
        G = A.body,
        Z = LY.take(G, {
            message: LY.expectString
        });
    Object.assign(B, Z);
    let Y = new Fn.ThrottlingException({
        $metadata: P01(A),
        ...B
    });
    return LY.decorateServiceException(Y, A.body)
}, FX3 = async (A, Q) => {
    let B = LY.map({}),
        G = A.body,
        Z = LY.take(G, {
            message: LY.expectString
        });
    Object.assign(B, Z);
    let Y = new Fn.ValidationException({
        $metadata: P01(A),
        ...B
    });
    return LY.decorateServiceException(Y, A.body)
}, YOB = (A, Q) => {
    return Q.eventStreamMarshaller.deserialize(A, async (B) => {
        if (B.chunk != null) return {
            chunk: await CX3(B.chunk, Q)
        };
        if (B.internalServerException != null) return {
            internalServerException: await EX3(B.internalServerException, Q)
        };
        if (B.modelStreamErrorException != null) return {
            modelStreamErrorException: await zX3(B.modelStreamErrorException, Q)
        };
        if (B.validationException != null) return {
            validationException: await UX3(B.validationException, Q)
        };
        if (B.throttlingException != null) return {
            throttlingException: await $X3(B.throttlingException, Q)
        };
        return {
            $unknown: A
        }
    })
}, EX3 = async (A, Q) => {
    let B = {
        ...A,
        body: await TOA(A.body, Q)
    };
    return VX3(B, Q)
}, zX3 = async (A, Q) => {
    let B = {
        ...A,
        body: await TOA(A.body, Q)
    };
    return HX3(B, Q)
}, CX3 = async (A, Q) => {
    let B = {},
        G = await TOA(A.body, Q);
    return Object.assign(B, wX3(G, Q)), B
}, $X3 = async (A, Q) => {
    let B = {
        ...A,
        body: await TOA(A.body, Q)
    };
    return DX3(B, Q)
}, UX3 = async (A, Q) => {
    let B = {
        ...A,
        body: await TOA(A.body, Q)
    };
    return FX3(B, Q)
}, wX3 = (A, Q) => {
    return LY.take(A, {
        bytes: Q.base64Decoder
    })
}, P01 = (A) => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"] ?? "",
    extendedRequestId: A.headers["x-amz-id-2"] ?? "",
    cfId: A.headers["x-amz-cf-id"] ?? ""
}), qX3 = (A, Q) => LY.collectBody(A, Q).then((B) => Q.utf8Encoder(B)), TOA = (A, Q) => qX3(A, Q).then((B) => {
    if (B.length) return JSON.parse(B);
    return {}
});
