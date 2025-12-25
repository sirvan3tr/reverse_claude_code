var OW0 = U((O$2) => {
    Object.defineProperty(O$2, "__esModule", {
        value: !0
    });
    O$2.StreamDecoder = void 0;
    var Gb;
    (function(A) {
        A[A.NO_DATA = 0] = "NO_DATA", A[A.READING_SIZE = 1] = "READING_SIZE", A[A.READING_MESSAGE = 2] = "READING_MESSAGE"
    })(Gb || (Gb = {}));
    class L$2 {
        constructor(A) {
            this.maxReadMessageLength = A, this.readState = Gb.NO_DATA, this.readCompressFlag = Buffer.alloc(1), this.readPartialSize = Buffer.alloc(4), this.readSizeRemaining = 4, this.readMessageSize = 0, this.readPartialMessage = [], this.readMessageRemaining = 0
        }
        write(A) {
            let Q = 0,
                B, G = [];
            while (Q < A.length) switch (this.readState) {
                case Gb.NO_DATA:
                    this.readCompressFlag = A.slice(Q, Q + 1), Q += 1, this.readState = Gb.READING_SIZE, this.readPartialSize.fill(0), this.readSizeRemaining = 4, this.readMessageSize = 0, this.readMessageRemaining = 0, this.readPartialMessage = [];
                    break;
                case Gb.READING_SIZE:
                    if (B = Math.min(A.length - Q, this.readSizeRemaining), A.copy(this.readPartialSize, 4 - this.readSizeRemaining, Q, Q + B), this.readSizeRemaining -= B, Q += B, this.readSizeRemaining === 0) {
                        if (this.readMessageSize = this.readPartialSize.readUInt32BE(0), this.maxReadMessageLength !== -1 && this.readMessageSize > this.maxReadMessageLength) throw Error(`Received message larger than max (${this.readMessageSize} vs ${this.maxReadMessageLength})`);
                        if (this.readMessageRemaining = this.readMessageSize, this.readMessageRemaining > 0) this.readState = Gb.READING_MESSAGE;
                        else {
                            let Z = Buffer.concat([this.readCompressFlag, this.readPartialSize], 5);
                            this.readState = Gb.NO_DATA, G.push(Z)
                        }
                    }
                    break;
                case Gb.READING_MESSAGE:
                    if (B = Math.min(A.length - Q, this.readMessageRemaining), this.readPartialMessage.push(A.slice(Q, Q + B)), this.readMessageRemaining -= B, Q += B, this.readMessageRemaining === 0) {
                        let Z = [this.readCompressFlag, this.readPartialSize].concat(this.readPartialMessage),
                            Y = Buffer.concat(Z, this.readMessageSize + 5);
                        this.readState = Gb.NO_DATA, G.push(Y)
                    }
                    break;
                default:
                    throw Error("Unexpected read state")
            }
            return G
        }
    }
    O$2.StreamDecoder = L$2
});
