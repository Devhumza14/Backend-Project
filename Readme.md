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
