async function ay2(A) {
    let Q;
    do Q = await A.next(); while (!Q.done);
    return Q.value
}
