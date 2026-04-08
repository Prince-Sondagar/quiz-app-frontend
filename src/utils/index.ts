export const formatTime = (sec: number) => {
    const min = Math.floor(sec / 60);
    const s = sec % 60;
    console.log("min --->", min)
    console.log("s --->", s)
    return `${min}:${s < 10 ? "0" : ""}${s}`;
}


export const getFeedBack = (correctAnswer: number) => {

    if (correctAnswer >= 8) {
        return '🎉 Excellent'
    }

    if (correctAnswer >= 5 && correctAnswer <= 7) {
        return '🙂 Good'
    }

    return '🥲 Better Luck Next Time'

}

export const capatilize = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
}