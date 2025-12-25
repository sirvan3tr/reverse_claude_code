async function oe9(A, Q) {
    await A.setPayload(Q || A.getPayload())
}
