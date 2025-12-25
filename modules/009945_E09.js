function E09(A, Q) {
    if (A % 60 === 0) return (A > 0 ? "-" : "+") + ZG(Math.abs(A) / 60, 2);
    return f4A(A, Q)
}

