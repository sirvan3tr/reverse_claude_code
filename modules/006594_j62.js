function j62(A) {
    let Q = j31.safeParse(A);
    if (!Q.success) {
        let B = Q.error.flatten(),
            G = [...Object.entries(B.fieldErrors).map(([Z, Y]) => `${Z}: ${Y?.join(", ")}`), ...B.formErrors || []].filter(Boolean).join("; ");
        throw Error(`Invalid manifest: ${G}`)
    }
    return Q.data
}

