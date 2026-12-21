// Watch: the micro:bit has no clock chip, so time counts from power-on.
// Normal mode: A scrolls the time, the centre LED blinks every second.
// A+B enters set mode: A adds 1 hour, B adds 1 minute, A+B saves.
let offset = 0
let setting = false
let busy = false
let setHour = 0
let setMinute = 0
function wrapDay (seconds: number) {
    return (seconds % 86400 + 86400) % 86400
}
function nowSeconds () {
    return wrapDay(offset + Math.idiv(input.runningTime(), 1000))
}
function twoDigits (n: number) {
    if (n < 10) {
        return "0" + n
    }
    return "" + n
}
function formatTime (seconds: number) {
    return "" + twoDigits(Math.idiv(seconds, 3600)) + ":" + twoDigits(Math.idiv(seconds % 3600, 60))
}
input.onButtonPressed(Button.AB, function () {
    busy = true
    if (setting) {
        offset = wrapDay(setHour * 3600 + setMinute * 60 - Math.idiv(input.runningTime(), 1000))
        setting = false
        basic.showIcon(IconNames.Yes)
        basic.pause(500)
        basic.clearScreen()
    } else {
        setHour = Math.idiv(nowSeconds(), 3600)
        setMinute = Math.idiv(nowSeconds() % 3600, 60)
        setting = true
        basic.showString("SET")
    }
    busy = false
})
input.onButtonPressed(Button.A, function () {
    busy = true
    if (setting) {
        setHour = (setHour + 1) % 24
        basic.showNumber(setHour)
    } else {
        basic.showString(formatTime(nowSeconds()))
        // A+B can enter set mode while the time is still scrolling.
        // Don't wipe what set mode is showing.
        if (!(setting)) {
            basic.clearScreen()
        }
    }
    busy = false
})
input.onButtonPressed(Button.B, function () {
    if (setting) {
        busy = true
        setMinute = (setMinute + 1) % 60
        basic.showNumber(setMinute)
        busy = false
    }
})
basic.forever(function () {
    if (!(setting) && !(busy)) {
        if (nowSeconds() % 2 == 0) {
            led.plot(2, 2)
        } else {
            led.unplot(2, 2)
        }
    }
    basic.pause(100)
})
