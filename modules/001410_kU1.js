function kU1(A) {
    if (!A.src) return;
    if (A.src.onopen = null, A.src.onerror = null, A.src.close(), A.src = null, A.state === "active") A.state = "disabled"
}

