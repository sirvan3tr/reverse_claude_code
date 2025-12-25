function nY7(A, Q) {
    return qF0(A).map((B) => {
        let G = B.startsWith("x-anthropic-billing-header");
        return {
            type: "text",
            text: B,
            ...Q && !G ? {
                cache_control: WfA()
            } : {}
        }
    })
}
