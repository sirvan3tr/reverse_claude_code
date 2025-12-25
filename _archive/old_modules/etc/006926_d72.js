var d72 = U((AIZ, m72) => {
    var F75 = Tk();
    class u72 extends F75 {
        constructor(A, Q) {
            super(A);
            this.onItemPop = Q.onItemPop
        }
        _getOverriddenMethods(A, Q) {
            return {
                pop() {
                    A.onItemPop(this.current), Q.pop.call(this)
                },
                popAllUpToHtmlElement() {
                    for (let B = this.stackTop; B > 0; B--) A.onItemPop(this.items[B]);
                    Q.popAllUpToHtmlElement.call(this)
                },
                remove(B) {
                    A.onItemPop(this.current), Q.remove.call(this, B)
                }
            }
        }
    }
    m72.exports = u72
});
