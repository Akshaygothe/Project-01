/** @format */

const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json");

const app = express();
const PORT = 8000;

app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  console.log("Hello from middelware 1");
  fs.appendFile(
    "log.txt",
    `${Date.now()} : ${req.ip}: ${req.method} : ${req.path}\n`,
    (err, data) => {
      next();
    },
  );
});

// Routes
app.get("/users", (req, res) => {
  const html = `
  <ul>
    ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
  </ul>
  `;
  res.send(html);
});

// REST API
app.get("/api/users", (req, res) => {
  return res.json(users);
});

// we can combine if routes are same in following way
// app
//   .route("/api/users/:id")
//   .get((req, res) => {
//     const id = Number(req.params.id);
//     const user = users.find((user) => user.id === id);
//     return res.json(user);
//   })
//   .patch((req, res) => {
//     // TODO: Edit the user with id
//     return res.json({ status: "Pending" });
//   })
//   .delete((req, res) => {
//     // TODO: Delete the user with id
//     return res.json({ status: "Pending" });
//   });

app.get("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);
  return res.json(user);
});

app.post("/api/users", (req, res) => {
  const body = req.body;
  console.log("Body: ", body);
  users.push({ ...body, id: users.length + 1 });
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
    return res.json({ status: "Success", id: users.length });
  });
  // TODO: Create new user
});

app.patch("/api/users/:id", (req, res) => {
  // TODO: Edit the user with id
  return res.json({ status: "Pending" });
});

app.delete("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);
  if (user) {
    const remaningUsers = users.splice(id, 1);
    fs.writeFile(
      "./MOCK_DATA.json",
      JSON.stringify(remaningUsers),
      (err, data) => {
        return res.json({ status: "Successfully Deleted", user: user });
      },
    );
  } else {
    return res.json({ status: `Unsuccessful, User Not found with id: ${id}` });
  }
});

app.listen(PORT, () => console.log(`Server Started At PORT: ${PORT}`));
