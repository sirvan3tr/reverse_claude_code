function BA1(A) {
    if (A.length < 4) return "image/png";
    if (A[0] === 137 && A[1] === 80 && A[2] === 78 && A[3] === 71) return "image/png";
    if (A[0] === 255 && A[1] === 216 && A[2] === 255) return "image/jpeg";
    if (A[0] === 71 && A[1] === 73 && A[2] === 70) return "image/gif";
    if (A[0] === 82 && A[1] === 73 && A[2] === 70 && A[3] === 70) {
        if (A.length >= 12 && A[8] === 87 && A[9] === 69 && A[10] === 66 && A[11] === 80) return "image/webp"
    }
    return "image/png"
}

