async function ks5() {
    let A = await izB();
    if (!A) return !1;
    return (await Promise.all(["MERGE_HEAD", "REBASE_HEAD", "CHERRY_PICK_HEAD", "REVERT_HEAD"].map((G) => js5(Ts5(A, G)).then(() => !0).catch(() => !1)))).some(Boolean)
}
