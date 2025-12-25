function esA(A, Q) {
    var B = A.sortIndex - Q.sortIndex;
    return B !== 0 ? B : A.id - Q.id
}

