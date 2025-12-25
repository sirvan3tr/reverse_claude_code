function CAQ(A) {
    let Q = A.apiHost || "https://cdn.growthbook.io";
    return {
        apiHost: Q.replace(/\/*$/, ""),
        streamingHost: (A.streamingHost || Q).replace(/\/*$/, ""),
        apiRequestHeaders: A.apiHostRequestHeaders,
        streamingHostRequestHeaders: A.streamingHostRequestHeaders
    }
}

