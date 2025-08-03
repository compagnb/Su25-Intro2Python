# this makes a tiny blocky turtle:
#import turtle
#turtle.shape('turtle')



#Week 3 lists
#Armaan Arora
#


goodieBag=[]   # empty list :(

fullGoodieBag=["candy", "Toys", "Party horns"]

print (fullGoodieBag)

fullGoodieBag.remove("candy")
print (fullGoodieBag)

fullGoodieBag.remove("Toys")
fullGoodieBag.remove("Party horns")
print (fullGoodieBag)
fullGoodieBag.append("puppies")
print (fullGoodieBag)
fullGoodieBag.append("Dog treats")
# goodie bag questions:
a1 = input("What do you want in your goodie bag?")
fullGoodieBag.append(a1)
a2 = input("What else do you want in your goodie bag")
fullGoodieBag.append(a2)
a3 = input("What else do u want in ur goodie bag?")
fullGoodieBag.append(a3)
print (fullGoodieBag)
