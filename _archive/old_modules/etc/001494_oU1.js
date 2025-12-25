var oU1 = U((ub7, eAQ) => {
    eAQ.exports = T14;

    function T14(A) {
        Object.keys(A.jobs).forEach(P14.bind(A)), A.jobs = {}
    }

    function P14(A) {
        if (typeof this.jobs[A] == "function") this.jobs[A]()
    }
});
