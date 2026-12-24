scores = [58, 76, 90, 96]
average = sum(scores) / len(scores)
passed = 0

for score in scores:
    if score >= 60:
        passed += 1

print("人数", len(scores))
print("平均分", average)
print("及格人数", passed)
