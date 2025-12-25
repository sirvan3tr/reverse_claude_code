function XP3(A) {
    return FdB("sha256").update(A).digest("hex").slice(0, 16)
}

