async function TJ9(A) {
    if (A.source === "built-in") throw Error("Cannot delete built-in agents");
    let Q = jA(),
        B = dH1(A);
    if (Q.existsSync(B)) Q.unlinkSync(B)
}
