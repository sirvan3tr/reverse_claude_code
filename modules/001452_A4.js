function _A4(A, Q, B, G) {
    let Z = dU1(Q, B),
        Y = A.user.stickyBucketAssignmentDocs && A.user.stickyBucketAssignmentDocs[Z] ? A.user.stickyBucketAssignmentDocs[Z].assignments || {} : {},
        J = {
            ...Y,
            ...G
        },
        X = JSON.stringify(Y) !== JSON.stringify(J);
    return {
        key: Z,
        doc: {
            attributeName: Q,
            attributeValue: B,
            assignments: J
        },
        changed: X
    }
}

