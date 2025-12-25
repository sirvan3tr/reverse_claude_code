function ow1(A) {
    if (A.cancelToken) A.cancelToken.throwIfRequested();
    if (A.signal && A.signal.aborted) throw new lq(null, A)
}

