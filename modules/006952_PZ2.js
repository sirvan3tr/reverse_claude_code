function PZ2(A, {
    verbose: Q
}) {
    if (!A.file_path) return null;
    if (A.file_path.startsWith(Hw())) return "";
    return Q ? A.file_path : r3(A.file_path)
}

