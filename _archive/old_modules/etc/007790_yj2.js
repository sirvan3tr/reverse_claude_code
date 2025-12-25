function yj2(A) {
    for (let Q of A) {
        let B = Kd.get(Q);
        if (B && B.responseAttachmentSent) k(`Hooks: Removing delivered hook ${Q}`), Kd.delete(Q)
    }
}
