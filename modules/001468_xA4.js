function xA4(A) {
    let Q;
    if (typeof ArrayBuffer < "u" && ArrayBuffer.isView) Q = ArrayBuffer.isView(A);
    else Q = A && A.buffer && RAQ(A.buffer);
    return Q
}

