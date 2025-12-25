function my2(A) {
    let [Q] = qF0(A);
    n("tengu_sysprompt_block", {
        snippet: Q?.slice(0, 20),
        length: Q?.length ?? 0,
        hash: Q ? Og5("sha256").update(Q).digest("hex") : ""
    })
}

