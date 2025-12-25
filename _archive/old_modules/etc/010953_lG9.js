var lG9 = U((f37) => {
    var k37 = jL0(),
        b37 = UL0();
    f37.process = function(A, Q) {
        let B = [],
            G = new k37(A);
        return new b37(Q, {
            read: G.read.bind(G),
            write: function(Y) {
                B.push(Y)
            },
            complete: function() {}
        }).start(), G.process(), Buffer.concat(B)
    }
});
