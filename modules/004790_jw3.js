function jw3(A, Q) {
    let B = A.indexOf(LV.CACHE_KEY) === 0,
        G = !0;
    if (Q) G = Q.hasOwnProperty("failedRequests") && Q.hasOwnProperty("errors") && Q.hasOwnProperty("cacheHits");
    return B && G
}

