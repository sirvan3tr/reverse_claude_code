function RA4(A, Q, B) {
    if (!A.user.stickyBucketAssignmentDocs) return {};
    let {
        hashAttribute: G,
        hashValue: Z
    } = Ie(A, Q), Y = dU1(G, HzA(Z)), {
        hashAttribute: J,
        hashValue: X
    } = Ie(A, B), I = X ? dU1(J, HzA(X)) : null, W = {};
    if (I && A.user.stickyBucketAssignmentDocs[I]) Object.assign(W, A.user.stickyBucketAssignmentDocs[I].assignments || {});
    if (A.user.stickyBucketAssignmentDocs[Y]) Object.assign(W, A.user.stickyBucketAssignmentDocs[Y].assignments || {});
    return W
}

