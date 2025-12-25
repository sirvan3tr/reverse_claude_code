async function Cj2() {
    let A = await Ej2();
    if (A.length > 0) return {
        eligible: !1,
        errors: A
    };
    return {
        eligible: !0
    }
}

