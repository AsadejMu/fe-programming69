const getGrade = (score) => {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
};

console.log(getGrade(85)); // Output: A
console.log(getGrade(75)); // Output: B
console.log(getGrade(65)); // Output: C
console.log(getGrade()); // Output: F