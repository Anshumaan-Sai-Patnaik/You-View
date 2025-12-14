const mysql = require("mysql2");
const {faker} = require("@faker-js/faker");

const connection = mysql.createConnection({
    host:'localhost',
    user: 'root',
    database: 'YouView',
    password: 'Sonu@2006'
});

// let data = [];
// let getRandomUser = () =>{
//     return [
//         faker.string.uuid(),
//         faker.internet.username(),
//         faker.internet.email(),
//         faker.internet.password()
//     ];
// };
// for(let i=0; i<622; i++){
//     data.push(getRandomUser());
// }

// let q1 = `INSERT INTO users(userID, username, emailID, password) VALUES ?`;
// try{
//     connection.query(q1, [data], (err, result) =>{
//         if(err) throw err;
//         console.log(result);
//     });
// } catch{
//     console.log(err);
// }

// let data = [];
// let getRandomUser = () =>{
//     return faker.person.bio();
// };
// for(let i=0; i<622; i++){
//     data.push([getRandomUser()]);
// }
// let q1 = `SELECT userID FROM users` ;
// try{
//     connection.query(q1, (err, result) =>{
//         if(err) throw err;
//         for(let i=0; i<622; i++){
//             data[i].push(result[i].userID);
//         }
//         let q2 = `INSERT INTO get_user(about, userID) VALUES ?`;
//         try{
//             connection.query(q2, [data], (err, result) =>{
//                 if(err) throw err;
//                 console.log(result);
//             });
//         } catch{
//             console.log(err);
//         }
//     });
// } catch{
//     console.log(err);
// }

// let id = "528d5c92-c59f-4ce0-b45d-17cc786e2508";
//     let q = `SELECT 
//                 users.userID,
//                 users.username,
//                 users.emailID,
//                 get_user.about
//                 FROM
//                 users
//                 JOIN get_user
//                 ON users.userID = get_user.userID
//                 WHERE users.userID = ?
//             `;

// connection.query(q, [id], (err, result) => {
//     if (err) throw err;
//     console.log(result);
// });



const express = require("express");
const app = express();
const port = 3000;
const methodOverride = require('method-override');
const {v4: uuidv4} = require('uuid');

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static("public"));

app.set("view engine", "ejs");

app.listen(port, () => {
    console.log("Listening to Port: 3000");
});

app.get("/home", (req, res) => {
    let q= `SELECT * FROM users`;
    try{
        connection.query(q, (err, result) =>{
            if(err) throw err;
            res.render("home.ejs", {usersData: result});
        });
    } catch(err){
        console.log(err);
    }
})

app.get("/home/user/:id",(req, res) =>{
    let {id} = req.params;
    let q = `SELECT 
                users.userID,
                users.username,
                users.emailID,
                get_user.about
            FROM users
            JOIN get_user
            ON users.userID = get_user.userID
            WHERE users.userID = ?
            `;
    try{
        connection.query(q, [id], (err, result) => {
            if (err) throw err;
            res.render("user.ejs", {userData: result[0]});
        });
    } catch{
        console.log(err);
    }
})

app.post("/home/you", (req, res) =>{
    let {username, password} = req.body;
    let q = `SELECT 
                users.userID, 
                users.username, 
                users.emailID, 
                get_user.about 
            FROM users 
            JOIN get_user 
            ON users.userID = get_user.userID
            WHERE 
                users.username = ? 
            AND 
                users.password = ?
            `;
    try{
        connection.query(q, [username, password], (err, result) => {
            if (err) throw err;
            if (result.length === 0) return res.send("You're not found. Try again!");
            res.render("you.ejs", {yourData: result[0]});
        });
    } catch{
        console.log(err);
    }
})

app.delete("/home/user/:id", (req, res) =>{
    let {id} = req.params;
    let q1 = `DELETE FROM get_user WHERE get_user.userID = ?`;
    try{
        connection.query(q1, [id], (err, result) => {
            if (err) throw err;
            let q2 = `DELETE FROM users WHERE users.userID = ?`;
            try{
                connection.query(q2, [id], (err, result) => {
                    if (err) throw err;
                    res.redirect("http://localhost:3000/home");
                });
            } catch{
                console.log(err);
            }
        });
    } catch{
        console.log(err);
    }
})

app.patch("/home/user/:id", (req, res) => {
    let {id} = req.params;
    let old_username = req.body.old_username;
    let old_emailID = req.body.old_emailID;
    let new_username = req.body.new_username;
    let new_emailID = req.body.new_emailID;
    let new_about = req.body.about;

    if (old_username != new_username){
        let q1 = `SELECT 1 FROM users WHERE username = ?`;
        try {
            connection.query(q1, [new_username], (err, result) => {
                if (err) throw err;
                if (result.length > 0) {
                    return res.status(409).send("Username already exists");
                }
                if (old_emailID != new_emailID){
                    let q2 = `SELECT 1 FROM users WHERE emailID = ?`;
                    try{
                        connection.query(q2, [new_emailID], (err, result) =>{
                            if(err) throw err;
                            if (result.length > 0) {
                                return res.status(409).send("EmailID already exists");
                            }
                            let q3 = `UPDATE users
                                    SET username = ?, emailID = ?
                                    WHERE users.userID = ?
                                    `;
                            try{
                                connection.query(q3, [new_username, new_emailID, id], (err, result) =>{
                                    if(err) throw err;
                                    let q4 = `UPDATE get_user
                                            SET about = ?
                                            WHERE get_user.userID = ?
                                            `;
                                    try{
                                        connection.query(q4, [new_about, id], (err, result) => {
                                            if(err) throw err;
                                            res.redirect("http://localhost:3000/home");
                                        });
                                    } catch(err){
                                        console.log(err);
                                    }
                                });
                            } catch(err){
                                console.log(err);
                            }
                        });
                    } catch(err){
                        console.log(err);
                    }
                }
                else{
                    let q2 = `UPDATE users
                            SET username = ?, emailID = ?
                            WHERE users.userID = ?
                            `;
                    try{
                        connection.query(q2, [new_username, old_emailID, id], (err, result) =>{
                            if(err) throw err;
                            let q3 = `UPDATE get_user
                                    SET about = ?
                                    WHERE get_user.userID = ?
                                    `;
                            try{
                                connection.query(q3, [new_about, id], (err, result) => {
                                    if(err) throw err;
                                    res.redirect("http://localhost:3000/home");
                                });
                            } catch(err){
                                console.log(err);
                            }
                        });
                    } catch(err){
                        console.log(err);
                    }
                }
            });
        } catch (err) {
            console.log(err);
        }                
    }
    else{
        if (old_emailID != new_emailID){
            let q1 = `SELECT 1 FROM users WHERE emailID = ?`;
            try{
                connection.query(q1, [new_emailID], (err, result) =>{
                    if(err) throw err;
                    if (result.length > 0) {
                        return res.status(409).send("EmailID already exists");
                    }
                    let q2 = `UPDATE users
                            SET username = ?, emailID = ?
                            WHERE users.userID = ?
                            `;
                    try{
                        connection.query(q2, [old_username, new_emailID, id], (err, result) =>{
                            if(err) throw err;
                            let q3 = `UPDATE get_user
                                    SET about = ?
                                    WHERE get_user.userID = ?
                                    `;
                            try{
                                connection.query(q3, [new_about, id], (err, result) => {
                                    if(err) throw err;
                                    res.redirect("http://localhost:3000/home");
                                });
                            } catch(err){
                                console.log(err);
                            }
                        });
                    } catch(err){
                        console.log(err);
                    }
                });
            } catch(err){
                console.log(err);
            }
        }
        else{
            let q1 = `UPDATE users
                    SET username = ?, emailID = ?
                    WHERE users.userID = ?
                    `;
            try{
                connection.query(q1, [old_username, old_emailID, id], (err, result) =>{
                    if(err) throw err;
                    let q2 = `UPDATE get_user
                            SET about = ?
                            WHERE get_user.userID = ?
                            `;
                    try{
                        connection.query(q2, [new_about, id], (err, result) => {
                            if(err) throw err;
                            res.redirect("http://localhost:3000/home");
                        });
                    } catch(err){
                        console.log(err);
                    }
                });
            } catch(err){
                console.log(err);
            }
        }
    } 
})

app.post("/home/new", (req, res) => {
    let id = uuidv4();
    let username = req.body.username;
    let password = req.body.password;
    let q = `SELECT 1 FROM users WHERE username = ?`;
    try {
        connection.query(q, [username], (err, result) => {
            if (err) throw err;
            if (result.length > 0) {
                return res.status(409).send("Username already exists");
            }
            let yourData = {
                userID: id,
                username: username,
                password: password
            };
            res.render("new.ejs", {yourData});
        });
    } catch (err) {
        console.log(err);
    }
})

app.post("/home/user/:id", (req, res) =>{
    let {id} = req.params;
    let new_username = req.body.username;
    let new_emailID = req.body.emailID;
    let new_password = req.body.password;
    let new_about = req.body.about;
    let q1 = `SELECT 1 FROM users WHERE emailID = ?`;
    try {
        connection.query(q1, [new_emailID], (err, result) => {
            if (err) throw err;
            if (result.length > 0) {
                return res.status(409).send("EmailID already exists");
            }
            let q2 = `INSERT INTO users
            (userID, username, emailID, password)
            VALUES
            (?, ?, ?, ?);
            `;
            try{
                connection.query(q2, [id, new_username, new_emailID, new_password], (err, result) =>{
                    if(err) throw err;
                    let q3 = `INSERT INTO get_user
                            (userID, about)
                            VALUES
                            (?, ?);
                            `;
                    try{
                        connection.query(q3, [id, new_about], (err, result) =>{
                            if(err) throw err;
                            res.redirect("http://localhost:3000/home");
                        });
                    } catch(err){
                        console.log(err);
                    }
                });
            } catch(err){
                console.log(err);
            }
        });
    } catch (err) {
        console.log(err);
    }
})