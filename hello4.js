function checkScore(score) {
  const passingGrade = 80;

  if (typeof score !== "number" || score < 0 || score > 100) {
    console.error("Invalid score:", score);
    return;
  }

  if (score >= passingGrade) {
    congratulateUser();
  } else {
    console.log("Keep practicing! You'll get it next time.");
  }
}

function congratulateUser() {
  console.log("Great job! You passed the test!");
}
checkScore(85); // Valid score, should congratulate
checkScore(75); // Invalid score, should log an error
checkScore(-5); // Invalid score, should log an error
checkScore(105); // Invalid score, should log an error
checkScore("A+"); // Invalid score, should log an error
