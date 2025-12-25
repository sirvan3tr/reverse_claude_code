function bvB(A) {
    if (!A) throw YQ(GQA);
    let B = /^([^\.\s]*)\.([^\.\s]+)\.([^\.\s]*)$/.exec(A);
    if (!B || B.length < 4) throw YQ(kn);
    return B[2]
}

