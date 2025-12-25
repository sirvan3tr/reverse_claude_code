function hf(A) {
    for (let Q = 0; Q < A.length; Q += 2000) process.stderr.write(A.substring(Q, Q + 2000))
}

