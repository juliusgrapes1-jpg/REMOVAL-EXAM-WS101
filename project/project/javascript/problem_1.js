// ============================================================
//  Problem 1: Valid Parentheses
//  Function: isValidParentheses(s)
//  Returns true if every open bracket is closed correctly
//  and in the correct order; otherwise returns false.
// ============================================================

function isValidParentheses(s) {
  // A stack to track open brackets we are waiting to close
  var stack = [];

  // Map each closing bracket to its matching opening bracket
  var matchingOpen = {
    ')': '(',
    '}': '{',
    ']': '['
  };

  // Set of all opening brackets for quick lookup
  var openBrackets = new Set(['(', '{', '[']);

  for (var i = 0; i < s.length; i++) {
    var char = s[i];

    if (openBrackets.has(char)) {
      // Push any opening bracket onto the stack
      stack.push(char);
    } else {
      // It's a closing bracket — the top of the stack must match
      if (stack.length === 0 || stack[stack.length - 1] !== matchingOpen[char]) {
        return false;
      }
      stack.pop();
    }
  }

  // Valid only if every open bracket has been closed
  return stack.length === 0;
}

// ── Test Cases ────────────────────────────────────────────
console.log("=== Problem 1: Valid Parentheses ===");
console.log('isValidParentheses("()")        →', isValidParentheses("()"));        // true
console.log('isValidParentheses("()[]{}")    →', isValidParentheses("()[]{}"));    // true
console.log('isValidParentheses("(]")        →', isValidParentheses("(]"));        // false
console.log('isValidParentheses("([)]")      →', isValidParentheses("([)]"));      // false
console.log('isValidParentheses("{[]}")      →', isValidParentheses("{[]}"));      // true
console.log('isValidParentheses("")          →', isValidParentheses(""));           // true
console.log('isValidParentheses("{")         →', isValidParentheses("{"));          // false
