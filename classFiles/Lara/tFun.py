import turtle # imports the library turtle
import random # imports the library

tArray=[]
tColor=input ("what color is my turtle?")
tShape=input("Pick a shape: turtle, circle, square, triangle")
tNumber=input("How many turtles do you want?")        
for i in range (int(tNumber)): # this is a for loop that counts to 100
    tArray.append(turtle.Turtle()) # add to the list or array
    tArray[i] .shape ("turtle") #call the function shape and pass
    tArray[i] .color (tColor)
    tArray[i] .goto (random.randint (-300,300), random.randint (-300, 300))
    
