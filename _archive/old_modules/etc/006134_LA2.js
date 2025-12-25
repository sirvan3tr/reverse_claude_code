function LA2(A, Q) {
    let B = A.match(/^\\\\wsl(?:\.localhost|\$)\\([^\\]+)(.*)$/);
    if (B) return B[1] === Q;
    return !0
}
