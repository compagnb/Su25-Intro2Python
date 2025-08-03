import turtle # imports the library turtle
import random # imports the library random

tArray=[] # this is an empty list/Array
tColor=input("what color is my turtle")
tShape=input("Pick a shape: turtle, circle, square, triangle")

for i in range(100): # this is a for loop that counts to 100
    tArray.append(turtle.Turtle()) # add to the list or an array
    tArray[i].shape(tShape)# call the function shape and pass the variable "turtle"
    tArray[i].color(tColor)
    tArray[i].goto(random.randint(-300,300), random.randint(-300,300))
