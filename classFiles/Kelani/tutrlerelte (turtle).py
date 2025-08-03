


import turtle
import random

tArray = []
tColor=input("what color is your turtle")
tShape=input("pick a shape: turtle, circle, square, triangle")
tName=input("how many turtle do you want")


for i in range(int(tName)) :
    tArray.append(turtle.Turtle())
    tArray[i] .shape("turtle")
    tArray[i] .color(tColor)
    tArray[i] .goto(random.randint(-300, 300), random.randint(-300, 300))

   




