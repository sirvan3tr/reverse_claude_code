var s79 = U((esY, r79) => {
    var F87 = Ls(),
        JL0 = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", " ", "$", "%", "*", "+", "-", ".", "/", ":"];

    function GFA(A) {
        this.mode = F87.ALPHANUMERIC, this.data = A
    }
    GFA.getBitsLength = function(Q) {
        return 11 * Math.floor(Q / 2) + 6 * (Q % 2)
    };
    GFA.prototype.getLength = function() {
        return this.data.length
    };
    GFA.prototype.getBitsLength = function() {
        return GFA.getBitsLength(this.data.length)
    };
    GFA.prototype.write = function(Q) {
        let B;
        for (B = 0; B + 2 <= this.data.length; B += 2) {
            let G = JL0.indexOf(this.data[B]) * 45;
            G += JL0.indexOf(this.data[B + 1]), Q.put(G, 11)
        }
        if (this.data.length % 2) Q.put(JL0.indexOf(this.data[B]), 6)
    };
    r79.exports = GFA
});
