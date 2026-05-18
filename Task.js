

// 1. Favorite food
let favoriteFood = "Pizza";
console.log("1. Favorite Food:", favoriteFood);

// 2. Mobile number
let mobileNumber = 9876543210;
console.log("2. Mobile Number:", mobileNumber);

// 3. Boolean with false value
let isAvailable = false;
console.log("3. Boolean:", isAvailable);

// 4. Undefined variable and typeof
let myVar;
console.log("4. typeof undefined variable:", typeof myVar);

// 5. Array with 6 animal names
let animals = ["Lion", "Tiger", "Elephant", "Zebra", "Giraffe", "Cheetah"];
console.log("5. Animals Array:", animals);

// 6. Print second animal (index 1)
console.log("6. Second Animal:", animals[1]);

// 7. Print last animal using length
console.log("7. Last Animal:", animals[animals.length - 1]);

// 8. Object with bike details
let bike = {
  name: "Royal Enfield",
  model: "Classic 350",
  color: "Black"
};
console.log("8. Bike Object:", bike);

// 9. Print bike color
console.log("9. Bike Color:", bike.color);

// 10. Subtract two variables
let num1 = 50;
let num2 = 20;
console.log("10. Subtraction:", num1 - num2);

// 11. Divide two variables
let a = 100;
let b = 4;
console.log("11. Division:", a / b);

// 12. Modulus 15 % 2
console.log("12. 15 % 2 =", 15 % 2);

// 13. Exponent 2 ** 5
console.log("13. 2 ** 5 =", 2 ** 5);

// 14. Post increment (returns value THEN increments)
let p = 5;
console.log("14. Post Increment (p++):", p++);
console.log("    Value after:", p);

// 15. Pre increment (increments THEN returns value)
let q = 10;
console.log("15. Pre Increment (++q):", ++q);

// 16. Post decrement (returns value THEN decrements)
let r = 20;
console.log("16. Post Decrement (r--):", r--);
console.log("    Value after:", r);

// 17. Pre decrement (decrements THEN returns value)
let s = 50;
console.log("17. Pre Decrement (--s):", --s);

// 18. 100 > 50
console.log("18. 100 > 50:", 100 > 50);

// 19. 25 < 10
console.log("19. 25 < 10:", 25 < 10);

// 20. 50 >= 50
console.log("20. 50 >= 50:", 50 >= 50);

// 21. 30 <= 25
console.log("21. 30 <= 25:", 30 <= 25);

// 22. == (loose equality — ignores type)
console.log('22. 10 == "10":', 10 == "10");

// 23. === (strict equality — checks type too)
console.log('23. 10 === "10":', 10 === "10");

// 24. != (loose inequality)
console.log('24. 25 != "25":', 25 != "25");

// 25. !== (strict inequality)
console.log('25. 25 !== "25":', 25 !== "25");

// 26. AND — both true
console.log("26. 10 > 5 && 20 > 15:", 10 > 5 && 20 > 15);

// 27. AND — one false
console.log("27. 5 > 10 && 20 > 15:", 5 > 10 && 20 > 15);

// 28. OR — one true
console.log("28. 5 > 10 || 20 > 15:", 5 > 10 || 20 > 15);

// 29. OR — both false
console.log("29. 2 > 5 || 1 > 10:", 2 > 5 || 1 > 10);

// 30. NOT — negates true
console.log("30. !(10 > 5):", !(10 > 5));

// 31. NOT — negates false
console.log("31. !(5 > 10):", !(5 > 10));

// 32. Ternary — 50 > 25
let result32 = 50 > 25 ? "True" : "False";
console.log("32. Ternary (50 > 25):", result32);

// 33. Ternary — age check
let result33 = 18 >= 21 ? "Adult" : "Minor";
console.log("33. Ternary (18 >= 21):", result33);

// 34. Array with 5 city names — print third city (index 2)
let cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata"];
console.log("34. Third City:", cities[2]);

// 35. Object with employee details — print name
let employee = {
  name: "Ravi Kumar",
  age: 30,
  department: "Engineering",
  salary: 75000
};
console.log("35. Employee Name:", employee.name);

// 36. String "100" — typeof
let strNum = "100";
console.log("36. typeof '100':", typeof strNum);

// 37. Number 100 — typeof
let num100 = 100;
console.log("37. typeof 100:", typeof num100);

// 38. Null variable
let emptyValue = null;
console.log("38. Null variable:", emptyValue);

// 39. Array with mixed datatypes
let mixedArray = [42, "Hello", true, null, undefined, { city: "Bangalore" }, [1, 2, 3]];
console.log("39. Mixed Array:", mixedArray);

// 40. Object with student details
let student = {
  name: "Priya Sharma",
  mark: 88,
  passed: true
};
console.log("40. Student Details:", student);