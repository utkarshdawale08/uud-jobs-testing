const dsaData = [
  {
    topic: "Arrays",
    questions: [
      {
        id: "two_sum",
        title: "Two Sum",
        difficulty: "Easy",
        companies: ["Google", "Amazon", "Microsoft"],
        problemStatement: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.",
        inputFormat: "nums = [2,7,11,15], target = 9",
        outputFormat: "[0,1]",
        testCases: [
          { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
          { input: [[3, 2, 4], 6], expected: [1, 2] },
          { input: [[3, 3], 6], expected: [0, 1] }
        ],
        codeTemplates: {
          javascript: `function twoSum(nums, target) {
    // Write your JavaScript code here
    
}`,
          python: `def twoSum(nums: List[int], target: int) -> List[int]:
    # Write your Python code here
    pass`,
          java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your Java code here
        
    }
}`,
          cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Write your C++ code here
        
    }
};`
        },
        validator: function(userFn, testCase) {
          // Dynamic Javascript runner
          const [nums, target] = testCase.input;
          try {
            const fn = new Function('nums', 'target', `
              ${userFn}
              return twoSum(nums, target);
            `);
            const result = fn(nums, target);
            
            // Compare arrays
            if (!Array.isArray(result) || result.length !== 2) return { pass: false, actual: JSON.stringify(result) };
            const pass = (result[0] === testCase.expected[0] && result[1] === testCase.expected[1]) || 
                         (result[0] === testCase.expected[1] && result[1] === testCase.expected[0]);
            return { pass, actual: JSON.stringify(result) };
          } catch (e) {
            return { pass: false, error: e.message };
          }
        }
      },
      {
        id: "contains_duplicate",
        title: "Contains Duplicate",
        difficulty: "Easy",
        companies: ["Amazon", "Microsoft", "Wipro"],
        problemStatement: "Given an integer array `nums`, return `true` if any value appears at least twice in the array, and return `false` if every element is distinct.",
        inputFormat: "nums = [1,2,3,1]",
        outputFormat: "true",
        testCases: [
          { input: [[1, 2, 3, 1]], expected: true },
          { input: [[1, 2, 3, 4]], expected: false },
          { input: [[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]], expected: true }
        ],
        codeTemplates: {
          javascript: `function containsDuplicate(nums) {
    // Write your JavaScript code here
    
}`,
          python: `def containsDuplicate(nums: List[int]) -> bool:
    # Write your Python code here
    pass`,
          java: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        // Write your Java code here
        
    }
}`,
          cpp: `class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        // Write your C++ code here
        
    }
};`
        },
        validator: function(userFn, testCase) {
          const [nums] = testCase.input;
          try {
            const fn = new Function('nums', `
              ${userFn}
              return containsDuplicate(nums);
            `);
            const result = fn(nums);
            const pass = result === testCase.expected;
            return { pass, actual: String(result) };
          } catch (e) {
            return { pass: false, error: e.message };
          }
        }
      }
    ]
  },
  {
    topic: "Strings",
    questions: [
      {
        id: "reverse_string",
        title: "Reverse String",
        difficulty: "Easy",
        companies: ["TCS", "Infosys", "Wipro"],
        problemStatement: "Write a function that reverses a string. The input string is given as an array of characters `s`.\n\nYou must do this by modifying the input array in-place with O(1) extra memory.",
        inputFormat: 's = [\"h\",\"e\",\"l\",\"l\",\"o\"]',
        outputFormat: '[\"o\",\"l\",\"l\",\"e\",\"h\"]',
        testCases: [
          { input: [["h", "e", "l", "l", "o"]], expected: ["o", "l", "l", "e", "h"] },
          { input: [["H", "a", "n", "n", "a", "h"]], expected: ["h", "a", "n", "n", "a", "H"] }
        ],
        codeTemplates: {
          javascript: `function reverseString(s) {
    // Write your JavaScript code here
    // Note: Modify s in-place and return s
    
}`,
          python: `def reverseString(s: List[str]) -> None:
    # Write your Python code here
    # Do not return anything, modify s in-place.
    pass`,
          java: `class Solution {
    public void reverseString(char[] s) {
        // Write your Java code here
        
    }
}`,
          cpp: `class Solution {
public:
    void reverseString(vector<char>& s) {
        // Write your C++ code here
        
    }
};`
        },
        validator: function(userFn, testCase) {
          const [s] = testCase.input;
          // clone s to avoid mutating shared test cases
          const sCopy = [...s];
          try {
            const fn = new Function('s', `
              ${userFn}
              return reverseString(s);
            `);
            const result = fn(sCopy);
            
            // if function doesn't return anything but modified array, check sCopy
            const finalVal = result !== undefined ? result : sCopy;
            const pass = JSON.stringify(finalVal) === JSON.stringify(testCase.expected);
            return { pass, actual: JSON.stringify(finalVal) };
          } catch (e) {
            return { pass: false, error: e.message };
          }
        }
      }
    ]
  },
  {
    topic: "Basic Logic",
    questions: [
      {
        id: "fizz_buzz",
        title: "Fizz Buzz",
        difficulty: "Easy",
        companies: ["Infosys", "TCS", "Wipro"],
        problemStatement: "Given an integer `n`, return a string array `answer` (1-indexed) where:\n\n* `answer[i] == \"FizzBuzz\"` if `i` is divisible by 3 and 5.\n* `answer[i] == \"Fizz\"` if `i` is divisible by 3.\n* `answer[i] == \"Buzz\"` if `i` is divisible by 5.\n* `answer[i] == i` (as a string) if none of the above conditions are true.",
        inputFormat: "n = 5",
        outputFormat: '[\"1\",\"2\",\"Fizz\",\"4\",\"Buzz\"]',
        testCases: [
          { input: [3], expected: ["1", "2", "Fizz"] },
          { input: [5], expected: ["1", "2", "Fizz", "4", "Buzz"] },
          { input: [15], expected: ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"] }
        ],
        codeTemplates: {
          javascript: `function fizzBuzz(n) {
    // Write your JavaScript code here
    
}`,
          python: `def fizzBuzz(n: int) -> List[str]:
    # Write your Python code here
    pass`,
          java: `class Solution {
    public List<String> fizzBuzz(int n) {
        // Write your Java code here
        
    }
}`,
          cpp: `class Solution {
public:
    vector<string> fizzBuzz(int n) {
        // Write your C++ code here
        
    }
};`
        },
        validator: function(userFn, testCase) {
          const [n] = testCase.input;
          try {
            const fn = new Function('n', `
              ${userFn}
              return fizzBuzz(n);
            `);
            const result = fn(n);
            const pass = JSON.stringify(result) === JSON.stringify(testCase.expected);
            return { pass, actual: JSON.stringify(result) };
          } catch (e) {
            return { pass: false, error: e.message };
          }
        }
      },
      {
        id: "fibonacci",
        title: "Fibonacci Number",
        difficulty: "Easy",
        companies: ["TCS", "Accenture"],
        problemStatement: "The Fibonacci numbers, commonly denoted `F(n)` form a sequence, called the Fibonacci sequence, such that each number is the sum of the two preceding ones, starting from 0 and 1. That is:\n\n* F(0) = 0, F(1) = 1\n* F(n) = F(n - 1) + F(n - 2), for n > 1.\n\nGiven `n`, calculate `F(n)`.",
        inputFormat: "n = 4",
        outputFormat: "3",
        testCases: [
          { input: [2], expected: 1 },
          { input: [3], expected: 2 },
          { input: [4], expected: 3 },
          { input: [6], expected: 8 }
        ],
        codeTemplates: {
          javascript: `function fib(n) {
    // Write your JavaScript code here
    
}`,
          python: `def fib(n: int) -> int:
    # Write your Python code here
    pass`,
          java: `class Solution {
    public int fib(int n) {
        // Write your Java code here
        
    }
}`,
          cpp: `class Solution {
public:
    int fib(int n) {
        // Write your C++ code here
        
    }
};`
        },
        validator: function(userFn, testCase) {
          const [n] = testCase.input;
          try {
            const fn = new Function('n', `
              ${userFn}
              return fib(n);
            `);
            const result = fn(n);
            const pass = Number(result) === testCase.expected;
            return { pass, actual: String(result) };
          } catch (e) {
            return { pass: false, error: e.message };
          }
        }
      }
    ]
  },
  {
    topic: "Stacks & Queues",
    questions: [
      {
        id: "valid_parentheses",
        title: "Valid Parentheses",
        difficulty: "Medium",
        companies: ["Google", "Amazon", "Microsoft"],
        problemStatement: "Given a string `s` containing just the characters `'('`, `')'`, `'{'`, `'}'`, `'['` and `']'`, determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.",
        inputFormat: 's = \"()[]{}\"',
        outputFormat: "true",
        testCases: [
          { input: ["()"], expected: true },
          { input: ["()[]{}"], expected: true },
          { input: ["(]"], expected: false },
          { input: ["([])"], expected: true }
        ],
        codeTemplates: {
          javascript: `function isValid(s) {
    // Write your JavaScript code here
    
}`,
          python: `def isValid(s: str) -> bool:
    # Write your Python code here
    pass`,
          java: `class Solution {
    public boolean isValid(String s) {
        // Write your Java code here
        
    }
}`,
          cpp: `class Solution {
public:
    bool isValid(string s) {
        // Write your C++ code here
        
    }
};`
        },
        validator: function(userFn, testCase) {
          const [s] = testCase.input;
          try {
            const fn = new Function('s', `
              ${userFn}
              return isValid(s);
            `);
            const result = fn(s);
            const pass = result === testCase.expected;
            return { pass, actual: String(result) };
          } catch (e) {
            return { pass: false, error: e.message };
          }
        }
      }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = dsaData;
}
