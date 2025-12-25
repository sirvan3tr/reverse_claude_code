function RO2(A, Q) {
    if (!HD()) return;
    let {
        content: B,
        truncated: G
    } = Qd(`[USER PROMPT]
${Q}`);
    A.setAttributes({
        new_context: B,
        ...G && {
            new_context_truncated: !0,
            new_context_original_length: Q.length
        }
    })
}

