function DdB(A) {
    if (!A?.file_path) return null;
    let Q = JIA(A.file_path);
    if (Q) return Q;
    return r3(A.file_path)
}
