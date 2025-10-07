import pandas as pd 
# a=[1,2,3,4]
# chars=pd.Series(a,index=["first","Second","third","fourth"])
# print(chars)
# print(chars["first"])
# print(chars["Second"])
# print(chars["third"])
# print(chars["fourth"])


# tools={"MONTH":"JANUARY","DAY":"TUESDAY","day3":777}
# kd=pd.Series(tools)
# print(kd)


# data={"ARTIFICIAL INTELLIGENCE":[3,4,6,7,8],
#       "DATA SCIENCE":[5,7,2,5,8],
#       "ASTRONOMY":[1,7,3,6,9]}
# jk=pd.Series(data)
# print(jk)



# data={"ARTIFICIAL INTELLIGENCE":[3,4,6,7,8],
#       "DATA SCIENCE":[5,7,2,5,8],
#       "ASTRONOMY":[1,7,3,6,9]}
# jk=pd.Series(data)
# print(jk.loc["DATA SCIENCE"])
# print(jk.iloc[1])

var = pd.read_csv("/Users/tanishtandon/Downloads/archive/mnist_train.csv")
print(var.head())
print(var.info())
print(var.isnull())
print(var.drop(3))
