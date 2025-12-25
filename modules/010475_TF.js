function TF({
    content: A,
    usage: Q
}) {
    return e69({
        content: typeof A === "string" ? [{
            type: "text",
            text: A === "" ? XL : A
        }] : A,
        usage: Q
    })
}

