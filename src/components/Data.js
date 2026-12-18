const questions = [
  {
    id: 1,
    question: "Which of the following is used to declare a variable in JavaScript?",
    type: "single",
    options: [
      "let",
      "variable",
      "define",
      "declare"
    ],
    correctAnswers: ["let"]
  },

  {
    id: 2,
    question: "Which of the following are valid JavaScript data types?",
    type: "multiple",
    options: [
      "String",
      "Number",
      "Boolean",
      "Character",
      "Object"
    ],
    correctAnswers: [
      "String",
      "Number",
      "Boolean",
      "Object"
    ]
  },

  {
    id: 3,
    question: "Which keyword is used to create a constant in JavaScript?",
    type: "single",
    options: [
      "constant",
      "const",
      "fixed",
      "static"
    ],
    correctAnswers: ["const"]
  },

  {
    id: 4,
    question: "Which of the following are JavaScript comparison operators?",
    type: "multiple",
    options: [
      "===",
      "!==",
      ">=",
      "&&",
      "++"
    ],
    correctAnswers: [
      "===",
      "!==",
      ">="
    ]
  },

  {
    id: 5,
    question: "What is the result of `typeof \"Hello\"`?",
    type: "single",
    options: [
      "text",
      "String",
      "string",
      "character"
    ],
    correctAnswers: ["string"]
  },

  {
    id: 6,
    question: "Which of the following are JavaScript loops?",
    type: "multiple",
    options: [
      "for",
      "while",
      "do...while",
      "repeat",
      "loop"
    ],
    correctAnswers: [
      "for",
      "while",
      "do...while"
    ]
  },

  // {
  //   id: 7,
  //   question: "Which method is used to add an item to the end of an array?",
  //   type: "single",
  //   options: [
  //     "push()",
  //     "add()",
  //     "append()",
  //     "insert()"
  //   ],
  //   correctAnswers: ["push()"]
  // },

  // {
  //   id: 8,
  //   question: "Which methods can be used to work with JavaScript arrays?",
  //   type: "multiple",
  //   options: [
  //     "map()",
  //     "filter()",
  //     "reduce()",
  //     "render()",
  //     "query()"
  //   ],
  //   correctAnswers: [
  //     "map()",
  //     "filter()",
  //     "reduce()"
  //   ]
  // },

  // {
  //   id: 9,
  //   question: "Which symbol is used for a single-line comment in JavaScript?",
  //   type: "single",
  //   options: [
  //     "//",
  //     "/*",
  //     "#",
  //     "<!--"
  //   ],
  //   correctAnswers: ["//"]
  // },

  // {
  //   id: 10,
  //   question: "Which of the following are JavaScript logical operators?",
  //   type: "multiple",
  //   options: [
  //     "&&",
  //     "||",
  //     "!",
  //     "===",
  //     "%"
  //   ],
  //   correctAnswers: [
  //     "&&",
  //     "||",
  //     "!"
  //   ]
  // },

  // {
  //   id: 11,
  //   question: "Which method converts a JSON string into a JavaScript object?",
  //   type: "single",
  //   options: [
  //     "JSON.parse()",
  //     "JSON.stringify()",
  //     "JSON.convert()",
  //     "JSON.object()"
  //   ],
  //   correctAnswers: ["JSON.parse()"]
  // },

  // {
  //   id: 12,
  //   question: "Which of the following can be used to create a function in JavaScript?",
  //   type: "multiple",
  //   options: [
  //     "function declaration",
  //     "function expression",
  //     "arrow function",
  //     "function.create()",
  //     "new function()"
  //   ],
  //   correctAnswers: [
  //     "function declaration",
  //     "function expression",
  //     "arrow function",
  //     "new function()"
  //   ]
  // },

  // {
  //   id: 13,
  //   question: "What does `===` mean in JavaScript?",
  //   type: "single",
  //   options: [
  //     "Assignment",
  //     "Loose equality",
  //     "Strict equality",
  //     "Not equal"
  //   ],
  //   correctAnswers: ["Strict equality"]
  // },

  // {
  //   id: 14,
  //   question: "Which of the following are JavaScript primitive values?",
  //   type: "multiple",
  //   options: [
  //     "String",
  //     "Number",
  //     "Boolean",
  //     "Object",
  //     "Undefined",
  //     "Symbol"
  //   ],
  //   correctAnswers: [
  //     "String",
  //     "Number",
  //     "Boolean",
  //     "Undefined",
  //     "Symbol"
  //   ]
  // },

  // {
  //   id: 15,
  //   question: "Which keyword is used to exit a loop?",
  //   type: "single",
  //   options: [
  //     "stop",
  //     "exit",
  //     "break",
  //     "end"
  //   ],
  //   correctAnswers: ["break"]
  // },

  // {
  //   id: 16,
  //   question: "Which of the following are ways to declare variables in JavaScript?",
  //   type: "multiple",
  //   options: [
  //     "var",
  //     "let",
  //     "const",
  //     "variable",
  //     "define"
  //   ],
  //   correctAnswers: [
  //     "var",
  //     "let",
  //     "const"
  //   ]
  // },

  // {
  //   id: 17,
  //   question: "What does `Array.isArray([])` return?",
  //   type: "single",
  //   options: [
  //     "true",
  //     "false",
  //     "undefined",
  //     "null"
  //   ],
  //   correctAnswers: ["true"]
  // },

  // {
  //   id: 18,
  //   question: "Which methods can be used to remove elements from an array?",
  //   type: "multiple",
  //   options: [
  //     "pop()",
  //     "shift()",
  //     "splice()",
  //     "remove()",
  //     "deleteAll()"
  //   ],
  //   correctAnswers: [
  //     "pop()",
  //     "shift()",
  //     "splice()"
  //   ]
  // },

  // {
  //   id: 19,
  //   question: "Which statement is used to make a decision in JavaScript?",
  //   type: "single",
  //   options: [
  //     "if",
  //     "check",
  //     "condition",
  //     "when"
  //   ],
  //   correctAnswers: ["if"]
  // },

  // {
  //   id: 20,
  //   question: "Which of the following are JavaScript conditional statements?",
  //   type: "multiple",
  //   options: [
  //     "if",
  //     "if...else",
  //     "switch",
  //     "for",
  //     "while"
  //   ],
  //   correctAnswers: [
  //     "if",
  //     "if...else",
  //     "switch"
  //   ]
  // },

  // {
  //   id: 21,
  //   question: "What does `null` represent in JavaScript?",
  //   type: "single",
  //   options: [
  //     "An empty or intentionally absent value",
  //     "A string",
  //     "A function",
  //     "An error"
  //   ],
  //   correctAnswers: [
  //     "An empty or intentionally absent value"
  //   ]
  // },

  // {
  //   id: 22,
  //   question: "Which of the following are JavaScript string methods?",
  //   type: "multiple",
  //   options: [
  //     "toUpperCase()",
  //     "toLowerCase()",
  //     "includes()",
  //     "map()",
  //     "charAt()"
  //   ],
  //   correctAnswers: [
  //     "toUpperCase()",
  //     "toLowerCase()",
  //     "includes()",
  //     "charAt()"
  //   ]
  // },

  // {
  //   id: 23,
  //   question: "Which keyword refers to the current object in a method?",
  //   type: "single",
  //   options: [
  //     "self",
  //     "this",
  //     "current",
  //     "object"
  //   ],
  //   correctAnswers: ["this"]
  // },

  // {
  //   id: 24,
  //   question: "Which of the following are JavaScript events?",
  //   type: "multiple",
  //   options: [
  //     "click",
  //     "submit",
  //     "change",
  //     "hover",
  //     "load"
  //   ],
  //   correctAnswers: [
  //     "click",
  //     "submit",
  //     "change",
  //     "load"
  //   ]
  // },

  // {
  //   id: 25,
  //   question: "Which method is used to convert a JavaScript object into a JSON string?",
  //   type: "single",
  //   options: [
  //     "JSON.parse()",
  //     "JSON.stringify()",
  //     "JSON.convert()",
  //     "JSON.toString()"
  //   ],
  //   correctAnswers: ["JSON.stringify()"]
  // },

  // {
  //   id: 26,
  //   question: "Which of the following are JavaScript array methods?",
  //   type: "multiple",
  //   options: [
  //     "find()",
  //     "some()",
  //     "every()",
  //     "contains()",
  //     "forEach()"
  //   ],
  //   correctAnswers: [
  //     "find()",
  //     "some()",
  //     "every()",
  //     "forEach()"
  //   ]
  // },

  // {
  //   id: 27,
  //   question: "What is the output of `2 + \"2\"` in JavaScript?",
  //   type: "single",
  //   options: [
  //     "4",
  //     "22",
  //     "NaN",
  //     "Error"
  //   ],
  //   correctAnswers: ["22"]
  // },

  // {
  //   id: 28,
  //   question: "Which of the following are commonly used browser storage mechanisms?",
  //   type: "multiple",
  //   options: [
  //     "localStorage",
  //     "sessionStorage",
  //     "cookies",
  //     "MongoStorage",
  //     "ReactStorage"
  //   ],
  //   correctAnswers: [
  //     "localStorage",
  //     "sessionStorage",
  //     "cookies"
  //   ]
  // },

  // {
  //   id: 29,
  //   question: "Which function is used to execute code after a specified amount of time?",
  //   type: "single",
  //   options: [
  //     "setTimeout()",
  //     "setInterval()",
  //     "delay()",
  //     "wait()"
  //   ],
  //   correctAnswers: ["setTimeout()"]
  // },

  // {
  //   id: 30,
  //   question: "Which of the following are features of modern JavaScript?",
  //   type: "multiple",
  //   options: [
  //     "Arrow functions",
  //     "Promises",
  //     "Destructuring",
  //     "Template literals",
  //     "Class syntax"
  //   ],
  //   correctAnswers: [
  //     "Arrow functions",
  //     "Promises",
    
  //     "Template literals",
  //     "Class syntax"
  //   ]
  // }
];

export default questions;