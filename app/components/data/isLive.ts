const END_DATE = new Date(Date.UTC(2026, 12, 12));

function isLiveFunc(): boolean {
    var currentDate = new Date();

    return currentDate < END_DATE;
}

export const IsLive: boolean = isLiveFunc();