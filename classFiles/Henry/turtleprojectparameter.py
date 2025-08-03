import turtle
import random

tArray=[]
tColor=input("What color is my turtle?")
tShape=input("Pick a shape: turtle, circle, square, triangle")
tNumber=input("How many turtles do you want?")

for i in range(int(tNumber)):
    tArray.append(turtle.Turtle()) # add to the list or an array
    tArray[i].shape(tShape)# call the function shape and pass the variable "turtle"
    tArray[i].color(tColor)
    tArray[i].goto(random.randint(-300,300), random.randint(-300,300))
