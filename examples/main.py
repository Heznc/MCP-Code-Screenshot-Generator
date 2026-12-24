from summary import describe

a = input("分数（用空格分开）：")
b = [float(x) for x in a.split()]
if b:
    print(describe(b))
else:
    print("没有输入分数")
