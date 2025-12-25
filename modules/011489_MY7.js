function MY7(A) {
    return A.replace(/\x1b\[[0-9;]*m/g, "")
}

