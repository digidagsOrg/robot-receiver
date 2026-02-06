radio.onReceivedNumber(function (receivedNumber) {
    basic.showNumber(receivedNumber)
    if (receivedNumber == 0) {
        kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo2, 180)
        basic.pause(500)
        kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo2, 0)
        basic.pause(500)
        kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo2, 90)
    }
    if (receivedNumber == 1) {
        kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo3, 180)
        basic.pause(500)
        kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo3, 0)
        basic.pause(500)
        kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo3, 90)
    }
})
basic.showIcon(IconNames.SmallHeart)
kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo1, 90)
kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo2, 90)
radio.setGroup(1)
