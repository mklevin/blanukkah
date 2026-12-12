const END_DATE = new Date("2026-12-12T00:00:00.000-05:00");

export function isLive(): boolean {
    var currentDate = new Date();
    console.log("CURRENT DATE: "  + currentDate);
    console.log("END DATE: " + END_DATE)

    return currentDate < END_DATE;
}