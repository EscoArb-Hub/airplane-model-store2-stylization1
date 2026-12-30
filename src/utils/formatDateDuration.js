import { differenceInYears, parseISO, format } from "date-fns";

export function diffYears(start, end) {
    let endDate = ""
    if (end === "now") {

        endDate = format(new Date(), "yyyy-MM-dd'T'HH:mm:ss");

        const year = differenceInYears(
            parseISO(endDate),
            parseISO(start)
        );
        console.log('year', year)
        return year+"+"
    } else {

        const years = differenceInYears(
            parseISO(end),
            parseISO(start)
        );
        return years
    }
}