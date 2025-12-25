function IP3(A) {
    return FdB("sha256").update(A).digest("hex")
}

