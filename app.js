import mysql from "mysql2/promise";      // for using promise version so that i can use async/await

//TODO: Steps are:
//! 1: to connect mysql server

const db = await mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"18Barun_ghorai",
    database:"mysql_db"
})
//  console.log("mysql connecteed successfully")  //Confirmation line if db is connected or not

//! 2: we need to create a db 

//await db.execute(`create database mysql_db`);  // database creation query
// console.log( await db.execute(`show databases`));

//! 3: we ned to create a table

    // await db.execute(`
    //     CREATE TABLE users (
    //     id INT AUTO_INCREMENT PRIMARY KEY,
    //     username VARCHAR(100) NOT NULL,
    //     email VARCHAR(100) NOT NULL UNIQUE );
    //     `);

//! 4: is to perform CRUD operation

//? 4.1 Insert the data into database
// TODO: (Not Recommended approach)
// await db.execute(` 
//     insert into users(username, email) 
//     values('Rakesh','Rakesh@gmail.com' )
//     `)
//TODO: (Recommmended approach:- Prepared Statements (Best practice) for inserting single row )
//  await db.execute(` 
//     insert into users (username,email) 
//     values ( ?,? )`,
//     ['Barun Ghorai','barunghorai@gmail.com']);
//TODO: We can insert multiple rows 
const values = 
[
    ['A','a@gmail.com'],
    ['B','b@gmail.com'],
    ['C','c@gmail.com'],
    ['D','d@gmail.com'],
    ['E','e@gmail.com'],
] 
 //await db.execute("insert into users(username,email) values(?)", [values]);   //! '(?)' indicates one colum. So it will show errors 
 //await db.execute("insert into users(username,email) values ?", [values]);    //! '?' except more than one column.
 // But still we get error for using 'execute' while inserting more than one row data.
 //await db.query("insert into users(username,email) values ?", [values]);       //TODO Now all rows will be inserted successfully.

//? 4.2 Read the data from the table
// const rows = await db.execute (` select * from users `);
// console.log(rows) //!:- O/P:-- 
//   All Existing Data along with following attributes and their types
//  [
    // `id` INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    // `username` VARCHAR(100) NOT NULL,
    // `email` VARCHAR(100) NOT NULL UNIQUE_KEY ]
//const [rows] = await db.execute(`select * from users `)   // For reading al data
//console.log(rows);     //TODO: Read All table data. 
//const [rows] = await db.execute(`select * from users where email="d@gmail.com" `) //TODO: Read data conditionally
//console.log(rows);

//? 4.3: Update: uodate the value of any attribute
//? Syntax: UPDATE table_name SET column1 = volu1, column2 = value2,.... WHERE condition.
try{
// const [rows] = await db.execute(` update users set email="efg@gmail.com" where username="C" `);
  const [rows] = await db.execute(` update users set email=? where username=?` , ["efgh@gmail.com","D"] );   //TODO: Best and secure use
    console.log(rows);                //TODO: Updated Successful
}catch(error){
console.error(error);            //TODO: NOTE:console.error():usually shows red error messages in the console, making them easier to notice.
}

//? 4.4: DELETE: Delete any rows:
//? Syntax: delete table_name where condition
//await db.execute(` delete from users where username="E"`)   //TODO: Delete successfull
const all = await db.execute(` select * from users`)
console.log(all);


