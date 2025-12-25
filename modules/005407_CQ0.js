function CQ0(A) {
    return Object.keys(A).filter((Q) => {
        return A[Q]._zod.optin === "optional" && A[Q]._zod.optout === "optional"
    })
}

