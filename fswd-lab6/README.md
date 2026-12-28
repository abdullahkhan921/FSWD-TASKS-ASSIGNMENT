# Full Stack Web Development — Lab 06

**Name:** M. Abdullah Khan  
**Roll No:** 241921  
**Class:** BSCS 5-B  

---

## Tasks Included

### Task 01 (`task1.js`) — Async/Await User Fetch with Validation
- Fetches a user by `id` from JSONPlaceholder (`https://jsonplaceholder.typicode.com/users/:id`) using `async/await` and `fetch`.
- Validates HTTP status (`response.ok`) and required user fields (`id`, `name`, `email`).
- Handles errors cleanly with `try/catch` and `.catch()`.

### Task 02 (`task2.js`) — Concurrent Fetch with `Promise.all`
- Fetches both a user (`/users/:id`) and a post (`/posts/:id`) concurrently using `Promise.all`.
- Validates both response objects (`user.id/name/email` and `post.id/title/body`) before returning `{ user, post }`.

---

## How to Run

```bash
node task1.js
node task2.js
```
