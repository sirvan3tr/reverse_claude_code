function NV1(A) {
    if (!v$.includes(A)) throw Error(`Invalid scope "${A}". Must be one of: ${v$.join(", ")}`)
}

