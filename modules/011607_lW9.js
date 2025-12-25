function lW9(A) {
    return function(Q) {
        return (new Map(A).get(Q) ?? (() => {}))(Q)
    }
}

