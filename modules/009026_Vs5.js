function Vs5(A, Q) {
    if (Q === "variable") {
        let B = A.slice(1);
        return `compgen -v ${t6([B])} 2>/dev/null`
    } else if (Q === "file") return `compgen -f ${t6([A])} 2>/dev/null | head -${j$0} | while IFS= read -r f; do [ -d "$f" ] && echo "$f/" || echo "$f "; done`;
    else return `compgen -c ${t6([A])} 2>/dev/null`
}

