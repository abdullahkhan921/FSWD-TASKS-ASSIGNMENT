// M. Abdullah Khan (241921) - BSCS 5-B
// Full Stack Web Development - Lab 06, Task 01

async function fetchUser(id) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch user");
    }
    const user = await response.json();
    if (!user.id || !user.name || !user.email) {
      throw new Error("Invalid user object");
    }
    return user;
  } catch (error) {
    throw error;
  }
}

fetchUser(1)
  .then(user => {
    console.log("User fetched successfully:");
    console.log(user);
  })
  .catch(error => {
    console.log("Error:", error.message);
  });
