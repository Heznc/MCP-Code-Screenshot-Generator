def describe(values):
    avg = sum(values) / len(values)
    passed = sum(score >= 60 for score in values)
    return f"平均分 {avg:.1f}，及格 {passed}/{len(values)} 人"
