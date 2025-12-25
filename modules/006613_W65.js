function W65(A) {
    return iG0("sha256").update(A).digest("hex").substring(0, 16)
}

