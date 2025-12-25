function CW1(A, Q) {
    let B = `NON-FATAL: Lock acquisition failed for ${A} (expected in multi-process scenarios)`,
        G = Q instanceof Error ? Error(B, {
            cause: Q
        }) : Error(`${B}: ${Q}`);
    t(G)
}

