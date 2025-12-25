function kK1() {
    let Q = (b1().passesUpsellSeenCount ?? 0) + 1;
    d0((B) => ({
        ...B,
        passesUpsellSeenCount: (B.passesUpsellSeenCount ?? 0) + 1
    })), n("tengu_guest_passes_upsell_shown", {
        seen_count: Q
    })
}

