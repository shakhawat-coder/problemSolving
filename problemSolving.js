// 1. Reverse a String
function reverseString(s) {
    if (typeof s !== "string") {
        return "Please provide string"
    }
    if (s.length > 1000) {
        return "Please provide string between 1000 charecter";

    }
    if (s.length == 0 || s.length == 1) {
        return s
    }
    let result = ""
    for (let i = s.length - 1; i >= 0; i--) {
        result += s[i]
    }
    return result
}

// 2. FizzBuzz
function fizzBuzz(n) {
    if (!Number.isInteger(n)) {
        console.log("Please provide integer number");
        return
    }
    if (n < 1 || n > 100) {
        console.log("Please provide number between 1 to 100");
        return
    }
    if (n == 1) {
        console.log(n);
        return
    }
    for (let i = 1; i <= n; i++) {
        if (i % 3 == 0 && i % 5 == 0) {
            console.log("FizzBuzz");
        } else if (i % 3 == 0) {
            console.log("Fizz");
        } else if (i % 5 == 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }

    }
}

// 3. Find the Largest Number in an Array
function largestNumber(nums) {
    if (nums.length == 0) {
        return "Array is empty";
    }
    let largest = nums[0]
    for (let i = 1; i < nums.length; i++) {
        const num = nums[i]
        if (!Number.isInteger(num)) {
            return "Please provide integer number";
        }
        if (num > largest) {
            largest = num;
        }
    }
    return largest
}

// 4. Check for Palindrome
function checkPalindrome(s) {
    if (typeof s !== "string") {
        return "Please provede string"
    }
    let string = s.toLowerCase().replace(/[^a-z0-9]/g, "");

    let reversed = "";
    for (let i = string.length - 1; i >= 0; i--) {
        reversed += string[i];
    }
    return string === reversed
}

// 5. Sum of Array Elements
function sumOfArray(nums) {
    if (nums.length > 500) {
        return "Number of element cannot be greater than 500"
    }

    let sum = 0;
    for (let i = 0; i < nums.length; i++) {
        const num = nums[i]
        if (!Number.isInteger(num)) {
            return "Please provide integer number";
        }
        sum += num;
    }
    return sum
}

// 6. Count Vowels
function countVowels(s) {
    if (!/^[a-zA-Z\s]*$/.test(s)) {
        return "Only English and space are allowed";
    }
    let count = 0
    let vowels = "aeiouAEIOU"
    for (let i = 0; i < s.length; i++) {
        if (vowels.includes(s[i])) {
            count++
        }
    }
    return count
}

// 7. Factorial Calculation
function factorialNumber(n) {
    if (!Number.isInteger(n)) {
        return "Please provide integer number";
    }
    if (n < 0 || n > 12) {
        return "Plese provide number between 1 to 12"
    }
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i
    }
    return result
}

// 8. Even or Odd List
function evenNumber(nums) {
    if (nums.length > 100) {
        return "Number of elements cannot be greater then 100"
    }
    let even = []
    for (let i = 0; i < nums.length; i++) {
        const num = nums[i]
        if (!Number.isInteger(num)) {
            return "Please provide integer number";
        }
        if (num % 2 == 0) {
            even.push(num)
        }
    }
    return even
}

// 10. Find the Minimum in an Array
function minimumNumber(nums) {
    if (nums.length == 0) {
        return "Array cannot be empty"
    }
    let minimum = nums[0]
    for (let i = 1; i < nums.length; i++) {
        const num = nums[i]
        if (!Number.isInteger(num)) {
            return "Please provide integer number";
        }
        if (num < minimum) {
            minimum = num
        }
    }
    return minimum
}

// 13. Remove Duplicates from a List
function removeDuplicate(nums) {
    for (let i = 1; i < nums.length; i++) {
        if (!Number.isInteger(nums[i])) {
            return "Please provide integer number";
        }
    }

    return [...new Set(nums)];
}

