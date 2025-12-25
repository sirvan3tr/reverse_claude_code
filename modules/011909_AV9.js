var AV9 = U((II7) => {
    var {
        Argument: sK9
    } = TD1(), {
        Command: cM0
    } = rK9(), {
        CommanderError: JI7,
        InvalidArgumentError: tK9
    } = LfA(), {
        Help: XI7
    } = hM0(), {
        Option: eK9
    } = gM0();
    II7.program = new cM0;
    II7.createCommand = (A) => new cM0(A);
    II7.createOption = (A, Q) => new eK9(A, Q);
    II7.createArgument = (A, Q) => new sK9(A, Q);
    II7.Command = cM0;
    II7.Option = eK9;
    II7.Argument = sK9;
    II7.Help = XI7;
    II7.CommanderError = JI7;
    II7.InvalidArgumentError = tK9;
    II7.InvalidOptionArgumentError = tK9
});
