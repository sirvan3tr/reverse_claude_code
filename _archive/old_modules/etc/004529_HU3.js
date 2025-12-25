function HU3(A, Q) {
    try {
        A.setAttribute("http.status_code", Q.status);
        let B = Q.headers.get("x-ms-request-id");
        if (B) A.setAttribute("serviceRequestId", B);
        if (Q.status >= 400) A.setStatus({
            status: "error"
        });
        A.end()
    } catch (B) {
        Iu.warning(`Skipping tracing span processing due to an error: ${CXA(B)}`)
    }
}
