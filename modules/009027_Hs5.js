function Hs5(A, Q) {
    if (Q === "variable") {
        let B = A.slice(1);
        return `print -rl -- \${(k)parameters[(I)${t6([B])}*]} 2>/dev/null`
    } else if (Q === "file") return `for f in ${t6([A])}*(N[1,${j$0}]); do [[ -d "$f" ]] && echo "$f/" || echo "$f "; done`;
    else return `print -rl -- \${(k)commands[(I)${t6([A])}*]} 2>/dev/null`
}
