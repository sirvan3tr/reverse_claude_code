function bU1(A) {
    A.src = v3A.eventSourceCall({
        host: A.host,
        clientKey: A.clientKey,
        headers: A.headers
    }), A.state = "active", A.src.addEventListener("features", A.cb), A.src.addEventListener("features-updated", A.cb), A.src.onerror = () => ae0(A), A.src.onopen = () => {
        A.errors = 0
    }
}

