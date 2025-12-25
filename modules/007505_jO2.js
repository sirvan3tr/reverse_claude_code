function jO2(A, Q) {
    if (!HD() || !Q) return;
    if (Q.modelOutput !== void 0) {
        let {
            content: B,
            truncated: G
        } = Qd(Q.modelOutput);
        if (A["response.model_output"] = B, G) A["response.model_output_truncated"] = !0, A["response.model_output_original_length"] = Q.modelOutput.length
    }
}

