# My Backend Project

My first backend project with Javascript
- [Model Link](https://app.eraser.io/workspace/nYXzqJtSlIm0D4BSgZfL?origin=share)





1. **Creation (Random Memory Spot):** JavaScript picks an available spot in memory (say `#001`) and creates the empty object `{}` right there.
2. **Prototype Attached:** It doesn't move the object. It just adds a hidden link (`[[Prototype]]`) inside `#001` that points over to `User.prototype`.
3. **Constructor Runs:** `this` points to `#001`, adding your properties (`username: "Ali"`) directly inside `#001`.
4. **Assigned to `user1`:** The object stays at `#001`. JavaScript simply points your `user1` variable to `#001` so you can find it later.

### Think of it like building a house:

* **Step 1:** You buy an empty plot of land at a random address (`#001`).
* **Step 2:** You connect the power line to the neighborhood grid (`User.prototype`).
* **Step 3:** The builders (`this`) put rooms and furniture inside that exact house.
* **Step 4:** You save the address (`#001`) in your contacts as `user1`.





# Understanding `this` in JavaScript

In JavaScript, the `this` keyword refers to the **execution context**—specifically, the object that is **calling** the function at runtime, not necessarily the object where the function was written.

> **Golden Rule:** Look at **where the function is called**, not where it is defined. Whatever object is to the left of the dot (`.`) is `this`.

---

## 1. Object Methods (Implicit Binding)
When a function is called as a method on an object, `this` points to that object.

```javascript
const user = {
  username: "Humza",
  greet() {
    // "this" refers to the object before the dot (`user`)
    console.log(`Hello, ${this.username}`);
  }
};

user.greet(); // Output: "Hello, Humza"
```

---

## 2. Constructors & Classes (`new` Binding)
When invoking a function or class constructor with the `new` keyword, JavaScript:
1. Creates a brand-new empty object in memory.
2. Binds `this` to that new object.
3. Links the object's prototype.
4. Returns the object automatically.

```javascript
class User {
  constructor(username) {
    // "this" points to the newly created instance (user1)
    this.username = username;
  }

  sayHi() {
    console.log(`Hi from ${this.username}`);
  }
}

const user1 = new User("Humza");
user1.sayHi(); // Output: "Hi from Humza"
```

---

## 3. Lost Context (Standalone Functions & Callbacks)
If you copy a method into a variable or pass it as a callback, it loses its link to the original object. Because there is no object before the dot when it runs, `this` defaults to the global object (`window`/`global`) or `undefined` in strict mode.

```javascript
const user = {
  username: "Humza",
  greet() {
    console.log(this.username);
  }
};

const standaloneGreet = user.greet;
standaloneGreet(); // Output: undefined (context is lost)
```

---

## 4. Arrow Functions (Lexical `this`)
Arrow functions do **not** have their own `this` binding. Instead, they capture `this` from the surrounding scope where they were created.

```javascript
const user = {
  username: "Humza",
  greetRegular: function () {
    console.log("Regular:", this.username);
  },
  greetArrow: () => {
    // Inherits `this` from the outer global/module scope, NOT `user`
    console.log("Arrow:", this.username);
  }
};

user.greetRegular(); // Output: "Regular: Humza"
user.greetArrow();   // Output: "Arrow: undefined"
```

### When Arrow Functions Are Useful
Because they inherit outer `this`, arrow functions are ideal inside callbacks (like `setTimeout` or `.map()`) within a regular method:

```javascript
const user = {
  username: "Humza",
  delayedGreet() {
    setTimeout(() => {
      // Inherits `this` from `delayedGreet()`, which is `user`
      console.log(`Delayed hello, ${this.username}`);
    }, 1000);
  }
};

user.delayedGreet(); // Output (after 1s): "Delayed hello, Humza"
```

---

## Summary Cheat Sheet

| Call Site | What `this` Points To |
| :--- | :--- |
| `obj.fn()` | `obj` (the object left of the dot) |
| `new Fn()` | The newly created instance |
| `fn()` | `undefined` (strict mode) or global object |
| `() => {}` | Lexical `this` from the outer enclosing scope |


# Understanding `this` in JavaScript

**Yes, spot on!** In standard JavaScript functions, `this` points to whatever object is to the **left of the dot** at the moment the method is called.

### How It Works in Your Code
* **The Caller (`User`):** When you run `User.printName()`, `User` is the object making the call.
* **The Binding (`this`):** JavaScript automatically sets `this = User` for that execution, so `this.name` looks inside `User` and finds `"Humza"`.

### What If Nothing Calls It? (The Catch)
If you extract the method and call it without an object in front of it, it loses that connection:

```javascript
const standaloneGreet = User.printName;
standaloneGreet(); // No object to the left of the dot!
```

* **Non-Strict Mode:** `this` falls back to the global object (`window` in browsers), printing `"hello my name is undefined"`.
* **Strict Mode (`"use strict"`):** `this` becomes `undefined`, throwing a `TypeError`.

*(Note: Arrow functions `() => {}` are the one major exception—they ignore who calls them and instead inherit `this` from the surrounding scope where they were written.)*


# How `this` Works with the `new` Keyword

When you use the **`new` keyword**, there is no existing object to the left of a dot—instead, JavaScript **creates a brand-new empty object in memory** and forces `this` to point to that new object.

### What Happens Step by Step
When you call `new User("Humza")`, JavaScript runs four steps behind the scenes:

1. **Creates an empty object:** `{}` is allocated in memory.
2. **Links the prototype:** The new object is connected to `User.prototype`.
3. **Binds `this`:** JavaScript sets `this = {}` (the brand-new object) and runs the function body, attaching properties like `this.name = "Humza"` onto it.
4. **Returns `this`:** Unless the function explicitly returns another object, it automatically returns the newly populated object.

---

### Code Example

```javascript
function User(name) {
  // Behind the scenes with `new`: this = {}
  this.name = name;
  this.printName = function () {
    console.log(`hello my name is ${this.name}`);
  };
  // Behind the scenes: return this
}

const user1 = new User("Humza");
user1.printName(); // Output: hello my name is Humza
```

---

### How the Return Hand-Off Works (`user1`)
1. **Inside `User`:** `this` holds the new object (`{ name: "Humza", printName: [Function] }`).
2. **Automatic `return this`:** Even without a `return` statement, `new` implicitly executes `return this` on the final line.
3. **Stored in `user1`:** The `=` operator assigns that returned object reference to `user1`. From that point on, `user1` *is* the object that `this` pointed to during creation.

---

### Why `new` Is Mandatory Here
* **With `new`:** `this` points to the fresh `user1` object, so `this.name = "Humza"` saves the data inside `user1` and returns it.
* **Without `new` (`const user1 = User("Humza")`):** It behaves like a regular standalone call. `this` points to the global object (`window`/`global`) or `undefined`, and `user1` ends up `undefined`.
