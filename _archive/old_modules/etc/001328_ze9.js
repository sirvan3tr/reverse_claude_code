function ze9(A) {
    if (typeof A != "function") throw TypeError(Ee9);
    return function() {
        var Q = arguments;
        switch (Q.length) {
            case 0:
                return !A.call(this);
            case 1:
                return !A.call(this, Q[0]);
            case 2:
                return !A.call(this, Q[0], Q[1]);
            case 3:
                return !A.call(this, Q[0], Q[1], Q[2])
        }
        return !A.apply(this, Q)
    }
}
