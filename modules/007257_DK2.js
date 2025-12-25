var DK2 = U((VK2) => {
    Object.defineProperty(VK2, "__esModule", {
        value: !0
    });
    VK2.createLoggingPartialSuccessResponseHandler = void 0;
    var eV5 = y9();

    function AH5(A) {
        return Object.prototype.hasOwnProperty.call(A, "partialSuccess")
    }

    function QH5() {
        return {
            handleResponse(A) {
                if (A == null || !AH5(A) || A.partialSuccess == null || Object.keys(A.partialSuccess).length === 0) return;
                eV5.diag.warn("Received Partial Success response:", JSON.stringify(A.partialSuccess))
            }
        }
    }
    VK2.createLoggingPartialSuccessResponseHandler = QH5
});
