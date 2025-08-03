# makes a turtle which is drawing a box:

import turtle
import random

tArray=[]
tColor=input("WHat color do you want your turtles to be?")
tShape=input("pick a shape: turtle, circle, square, triangle")
tNumber=input("Pick the number of shapes you want")
for i in range(int(tNumber)): # loop will keep running till the computer counts to the number in the parenthases
    tArray.append(turtle.Turtle()) # adding to the list
    tArray[i].shape(tShape) # call function shape
    tArray[i].color(tColor)
    tArray[i].goto (random.randint(-350,350), random.randint (-350,350)) # parameters going through the function


#cookieJar="This is a string Variable"
#print (cookieJar)
#functions!!!
#def function (parameter):
pass


#def helloWorld(nameparameter):
#    print ("hello, "+ nameparameter + "!")

#name = input ("What is your name")
#helloWorld(name)

#def cheatHello ():
#    print ("Hello, Armaan")

#name =input("What is your name")
#name2="Armaan"
#rollcall = ["Barb", "Armaan", "Henry", "karsen", "Avery", "Joshua"]
#for i in range (4):
#    helloWorld(roolcall[1])


#print (rollcall[1])

#import turtle
#turtle.shape('turtle')
#turtle.forward(200)
#turtle.right(90)
#turtle.forward(200)
#turtle.right(90)
#turtle.forward(200)
#turtle.right(90)
#turtle.forward(400)
#turtle.right(90)
#turtle.forward(200)
#turtle.right(90)
#turtle.forward(200)
