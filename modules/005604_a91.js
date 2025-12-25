function a91(A, Q) {
    return new A({
        type: "string",
        format: "cuid",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

