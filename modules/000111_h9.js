function h9(A) {
    for (let Q = 0; Q < A.length; Q += 2000) process.stdout.write(A.substring(Q, Q + 2000))
}

