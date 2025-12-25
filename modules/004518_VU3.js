function VU3(A, Q) {
    try {
        if (A.setStatus({
                status: "error",
                error: BB1(Q) ? Q : void 0
            }), CMA(Q) && Q.statusCode) A.setAttribute("http.status_code", Q.statusCode);
        A.end()
    } catch (B) {
        Iu.warning(`Skipping tracing span processing due to an error: ${CXA(B)}`)
    }
}

