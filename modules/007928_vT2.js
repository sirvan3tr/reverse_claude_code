function vT2(A, Q) {
    return {
        ...i4(A.innerType._def, Q),
        default: A.defaultValue()
    }
}
