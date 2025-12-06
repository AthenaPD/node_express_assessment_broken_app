### Conceptual Exercise

Answer the following questions below:

- What are some ways of managing asynchronous code in JavaScript?
# asynchronous callbacks and promises

- What is a Promise?
# A promise is a javascript object that guarantees a future value, which can have three states: pending, resolved and rejected.

- What are the differences between an async function and a regular function?
# An async function will not run immediately, but rather run asynchronously in javascript. An async function always returns promises. One can use await within an async function to pause the code within.

- What is the difference between Node.js and Express.js?
# Node.js is a Javascript environment to run the server-side of a web application. Express.js is a library within the Node.js environment.

- What is the error-first callback pattern?
# Error first callback pattern means the first parameter of the callback function is error. For example, with the File System Module, the readfile function takes a callback function as an argument, which itself takes err as its first parameter. Node will supply a error object to err if something bad happens, otherwise null to err.

- What is middleware?
# Middleware is code that runs in the middle of the request/response cycle! In Express, it's functions that have access to the request, response objects and can also call the next function. The global error handler was an example of middleware. 

- What does the `next` function do?
# The `next` function move the code within the request/response cycle to the next function.

- What are some issues with the following code? (consider all aspects: performance, structure, naming, etc)
# 1. We can simplify the code by predefining the base URL
# 2. The current function awaits each promises to resolve sequentially, which can really slow the code down. We can run these promises in parallel with Promise.all.

```js
async function getUsers() {
  const elie = await $.getJSON('https://api.github.com/users/elie');
  const joel = await $.getJSON('https://api.github.com/users/joelburton');
  const matt = await $.getJSON('https://api.github.com/users/mmmaaatttttt');

  return [elie, matt, joel];
}
```

```js
async function getUsers() {
  let baseURL = "https://api.github.com/users/";
  let users = await Promise.all([
    $.getJSON(`${baseURL}/elie`),
    $.getJSON(`${baseURL}/joelburton`),
    $.getJSON(`${baseURL}/mmmaaatttttt`)
  ]);
}
```
