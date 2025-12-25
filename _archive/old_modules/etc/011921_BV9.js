var BV9 = U((tL, QV9) => {
    var kS = AV9();
    tL = QV9.exports = {};
    tL.program = new kS.Command;
    tL.Argument = kS.Argument;
    tL.Command = kS.Command;
    tL.CommanderError = kS.CommanderError;
    tL.Help = kS.Help;
    tL.InvalidArgumentError = kS.InvalidArgumentError;
    tL.InvalidOptionArgumentError = kS.InvalidArgumentError;
    tL.Option = kS.Option;
    tL.createCommand = (A) => new kS.Command(A);
    tL.createOption = (A, Q) => new kS.Option(A, Q);
    tL.createArgument = (A, Q) => new kS.Argument(A, Q)
});
