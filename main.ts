let zak = 0
input.onButtonPressed(Button.A, function () {
    if (true) {
        basic.clearScreen()
        zak = 5
    }
    radio.setGroup(1)
})
input.onGesture(Gesture.Shake, function () {
    led.toggle(0, 0)
    basic.showNumber(10 * 7)
})
basic.forever(function () {
    basic.showString("my name  is   zaire")
})
