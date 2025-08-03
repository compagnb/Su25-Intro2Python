#cookieJar="this is a string Variable"
#print(cookieJar)
#Functions!!!

def function(parameter):
    pass

 
def helloWorld(nameParameter):
    print("hello, "+ nameParameter + " !")

def cheatHello():
    print("hello, Avery!")
    
name=input("what is your name?")
name2= "Henry"
rollCall=["Avery", "Henry", "Karsen", "Barb"]

for i in range(4):
    helloWorld(rollCall[i])

helloWorld(rollCall[2])

helloWorld(name)
helloWorld(name2)
cheatHello()
