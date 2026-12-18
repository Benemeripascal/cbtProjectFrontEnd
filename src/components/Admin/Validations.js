 export function validateQuizForm(formData, qoption, correct) {
   if (formData.quizId === "none") {
     return "Please select a quiz.";
   }

   if (!formData.question.trim()) {
     return "Please enter a question.";
   }

   if (!["Single", "Multiple"].includes(formData.questionType)) {
     return "Please select a valid question type.";
   }

   const answerLimit = Number.parseInt(formData.answerLimit, 10);
   if (
     !Number.isInteger(answerLimit) ||
     answerLimit < 1 ||
     answerLimit > (formData.questionType === "Single" ? 1 : 4)
   ) {
     return "Please select a valid answer limit.";
   }

   const optionsToValidate = qoption.slice(0, answerLimit === 4 ? 5 : 4);
   const optionTexts = optionsToValidate.map((option) => option.text.trim());

   if (optionTexts.some((option) => !option)) {
     return "Please fill in all answer options.";
   }

   if (
     new Set(optionTexts.map((option) => option.toLowerCase())).size !==
     optionTexts.length
   ) {
     return "Answer options must be unique.";
   }
   console.log("correct answer length", correct.length);
   console.log("answer limit", answerLimit);
   if (correct.length > answerLimit) {
     return `Select no more than ${answerLimit} correct answer${answerLimit === 1 ? "" : "s"}.`;
   }
   // what if the correct answer length is not equal to the answer limit? we should check that too
   if (correct.length < answerLimit) {
     return `Select at least ${answerLimit} correct answer${answerLimit === 1 ? "" : "s"}.`;
   }

   if (correct.length === 0) {
     return "Please select at least one correct answer.";
   }

   if (correct.some((answer) => !optionTexts.includes(answer.trim()))) {
     return "Correct answers must match the listed options.";
   }

   return "";
 }
