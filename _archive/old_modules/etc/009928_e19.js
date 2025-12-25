var e19 = O(() => {
    YQ7 = {
        full: "EEEE, MMMM do, y",
        long: "MMMM do, y",
        medium: "MMM d, y",
        short: "MM/dd/yyyy"
    }, JQ7 = {
        full: "h:mm:ss a zzzz",
        long: "h:mm:ss a z",
        medium: "h:mm:ss a",
        short: "h:mm a"
    }, XQ7 = {
        full: "{{date}} 'at' {{time}}",
        long: "{{date}} 'at' {{time}}",
        medium: "{{date}}, {{time}}",
        short: "{{date}}, {{time}}"
    }, t19 = {
        date: CV1({
            formats: YQ7,
            defaultWidth: "full"
        }),
        time: CV1({
            formats: JQ7,
            defaultWidth: "full"
        }),
        dateTime: CV1({
            formats: XQ7,
            defaultWidth: "full"
        })
    }
});
