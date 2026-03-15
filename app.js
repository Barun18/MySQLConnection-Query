import mysql from "mysql2/promise";      // promise allows to use async/await

//TODO: Steps are:
//! 1: to connect mysql server

const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "18Barun_ghorai",
    database: "mysql_db"
})
console.log("mysql connecteed successfully")  //Confirmation line if db is connected or not

//! 2: we need to create a db 

await db.execute(`create database mysql_db`); 
console.log( await db.execute(`show databases`));

//! 3: we ned to create a table

await db.execute(`
    CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE );
    `);

//! 4: to perform CRUD operation

//? 4.1 Insert the data into database
// TODO: (Not Recommended approach)
// await db.execute(` 
//     insert into users(username, email) 
//     values('Rakesh','Rakesh@gmail.com' )
//     `)
//TODO: (Recommmended approach:- Prepared Statements (Best practice) for inserting single row )
 await db.execute(` 
    insert into users (username,email) 
    values ( ?,? )`,
    ['Barun Ghorai','barunghorai@gmail.com']);
//TODO: We can insert multiple rows in single command
const values = 
[
    ['A','a@gmail.com'],
    ['B','b@gmail.com'],
    ['C','c@gmail.com'],
    ['D','d@gmail.com'],
    ['E','e@gmail.com'],
] 
//  await db.execute("insert into users(username,email) values(?)", [values]);   //! '(?)' indicates one colum. So it will show errors 
//  await db.execute("insert into users(username,email) values ?", [values]);    //! '?' except more than one column.
//But still we get error for using 'execute' while inserting more than one row data.
 await db.query("insert into users(username,email) values ?", [values]);       //TODO Now all rows will be inserted successfully.

//? 4.2 Read the data from the table
const rows = await db.execute (` select * from users `);
console.log(rows)                                                     //!:- O/P:-- 
// All Existing Data along with following attributes and their types
//  [
//     `id` INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
//     `username` VARCHAR(100) NOT NULL,
//     `email` VARCHAR(100) NOT NULL UNIQUE_KEY ]
const [rows_all] = await db.execute(`select * from users `)   //TODO: Read All table data.
console.log(rows_all);                                         
const [rows_] = await db.execute(`select * from users where email="d@gmail.com" `) //TODO: Read data conditionally
console.log(rows_);

//? 4.3: Update: update the value of any attribute
//? Syntax: UPDATE table_name SET column1 = volu1, column2 = value2,.... WHERE condition.
try{
const [rowsConditionally1] = await db.execute(` update users set email="efg@gmail.com" where username="C" `);
const [rowsConditionally2] = await db.execute(` update users set email=?
     where username=?` , ["efgh@gmail.com","D"] );   //TODO: Best and secure use
    console.log(rowsConditionally2);                //TODO: Updated Successful
}catch(error){
console.error(error);            //TODO: NOTE:console.error():usually shows red error messages in the console, 
// making them easier to notice.
}

//? 4.4: DELETE: Delete any rows:
//? Syntax: delete table_name where condition
await db.execute(` delete from users where username="E"`)   //TODO: Delete successfull
const all = await db.execute(` select * from users`)
console.log(all);


//! 5: JOINING
//? Creation atleast Two tables(PARENT table and CHILD table)
//? 5.1: Create Parent table(Department)
await db.execute(`CREATE TABLE Department(
     dept_id INT PRIMARY KEY,
     dept_name VARCHAR(50) NOT NULL,
     location VARCHAR(50),
     budget DECIMAL(10,2)
    )`);
console.log("Table is created..");

// Receiving data into variable
const deptValues = [
    ["2","Cyber Security","kharagpur","10000.00"],
    ["3","Networking","Kolkata","5000.00"],
    ["1","Web Development","Kolkata","30000.00"],
    ["5","IT","kharagpur","1000.00"],
    ["4","Cyber Security","medinipur","20000.00"],
    ["6","IT","medinipur","40000.00"],
    ["7","Cyber Security","Kolkata","15000.00"],
    ["8","Web Development","medinipur","23000.00"],
]
//Inserting data into table with the help of variable
await db.query(`insert into Department(dept_id,dept_name,location,budget) 
    values ?`,
    [deptValues]);
const [dv] = await db.execute(`SELECT * FROM Department`)
console.log(dv);
 

//? 5.2: create CHILD table
await db.execute(` CREATE TABLE employee (
   emp_id INT PRIMARY KEY,
   emp_name VARCHAR(100) NOT NULL,
   age INT,
   salary DECIMAL(10,2),
   email VARCHAR(100),
   join_date DATE,
   dept_id INT,
    FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
    )`)
// Receive data into variable
const empValue = [
    ["123","A","25","2000.00","a@gmail.com","2004-10-3","2"],
    ["125","B","23","4000.00","b@gmail.com","2009-10-4","3"],
    ["122","C","26","5000.00","c@gmail.com","2007-10-5","1"],
    ["126","D","29","130000.00","d@gmail.com","2003-10-8","1"],
    ["127","E","30","7000.00","e@gmail.com","2001-10-13","2"],
    ["124","F","33","34000.00","f@gmail.com","2000-10-23","4"],
    ["130","G","30","32000.00","g@gmail.com","2000-11-20","6"],
    ["129","H","38","25000.00","h@gmail.com","2000-12-22","7"]
]
//Inserting data into table with the help of variable
const empData = await db.query(`insert into employee(
emp_id,emp_name,age,salary,email,join_date,dept_id) 
values ?`,
[empValue] )
console.log(empData);

// Reading the stored data from the employee table
const [d] = (await db.execute(`select * FROM employee`))
console.log(d);


//TODO:( 5.3 ) INNER JOIN 
const [resultInnerJoin] = (await db.execute(`SELECT * FROM Department As d INNER JOIN employee As e ON d.dept_id = e.dept_id`))
console.log(resultInnerJoin);
//TODO:( 5.4 ) LEFT JOIN 
const [resultLeftJoin] = (await db.execute(`SELECT * FROM Department As d LEFT JOIN employee As e ON d.dept_id = e.dept_id`))
console.log(resultLeftJoin);
//TODO: ( 5.5 ) RIGHT JOIN 
const [resultRightJoin] = (await db.execute(`SELECT * FROM Department As d RIGHT JOIN employee As e ON d.dept_id = e.dept_id`))
console.log(resultRightJoin);

//TODO: ( 5.6 ) FULL OUTER JOIN
//? MySQL does not support FULL OUTER JOIN.We can combine LEFT and RIGHT JOIN by using UNION.
const [fullJoinData] = await db.execute(`SELECT * FROM Department as d
 LEFT JOIN employee as e
ON d.dept_id=e.dept_id
 UNION 
 SELECT * from Department as d
 RIGHT JOIN employee as e
ON d.dept_id=e.dept_id`)
console.log(fullJoinData);

//! changing the attribute name
await db.execute(`ALTER TABLE Department RENAME COLUMN dept_i TO dept_id`)
console.log("Altered");

//! 6: Delete the TABLE
 await db.execute(`DROP TABLE employee`);

