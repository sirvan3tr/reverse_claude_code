function BV0(A) {
    return oT5("sha256").update(A).digest("hex").slice(0, 12)
}

