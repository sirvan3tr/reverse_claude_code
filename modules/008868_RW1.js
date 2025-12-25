var RW1 = O(() => {
    bp2 = l(JA(), 1), fp2 = l(spA(), 1);
    W4A = class W4A extends bp2.Component {
        constructor(A) {
            super(A);
            this.state = {
                hasError: !1
            }
        }
        static getDerivedStateFromError() {
            return {
                hasError: !0
            }
        }
        componentDidCatch(A) {
            try {
                fp2.captureException(A)
            } catch {}
        }
        render() {
            if (this.state.hasError) return null;
            return this.props.children
        }
    }
});

