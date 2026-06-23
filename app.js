const express=require('express')
const app=express()
const fs=require('fs')
const path=require('path')
const cors = require('cors');
const { userInfo } = require('os');
app.use(cors());              
app.use(express.json());      
app.get('/',(req,res)=>{
    res.send('Hello World')
}) 
app.get('/api/expenses', (req, res) => {
   const expenses = JSON.parse(fs.readFileSync(path.join(__dirname, 'expenses.json'), 'utf8'));
   res.json(expenses);
});
app.post('/api/expenses', (req, res) => {
   const filePath = path.join(__dirname, 'expenses.json');
   const expenses = JSON.parse(fs.readFileSync(filePath, 'utf8'));
   const newExpense = req.body;
   expenses.push(newExpense);
fs.writeFileSync(filePath, JSON.stringify(expenses, null, 2), 'utf8');
res.json({ message: "Expense added successfully!" });
});
app.post('/api/createaccount', (req, res) => {
   const filePath = path.join(__dirname, 'users.json');
   const users = JSON.parse(fs.readFileSync(filePath, 'utf8'));
   const newuser = req.body;
   users.push(newuser);
fs.writeFileSync(filePath, JSON.stringify(users, null, 2), 'utf8');
res.json({ message: "user added successfully!" });
});
app.post('/api/income', (req, res) => {
   const filePath = path.join(__dirname, 'income.json');
   const income = JSON.parse(fs.readFileSync(filePath, 'utf8'));
   const newincome = req.body;
   income.push(newincome);
fs.writeFileSync(filePath, JSON.stringify(income, null, 2), 'utf8');
res.json({ message: "income added successfully!" });
});
app.get('/api/spendings',(req,res)=>{
    const filePath = path.join(__dirname, 'expenses.json');
   const expenses = JSON.parse(fs.readFileSync(filePath, 'utf8'));
   res.json(expenses)
})
app.get('/api/dashboard', (req, res) => {
    const expenses = JSON.parse(fs.readFileSync(path.join(__dirname, 'expenses.json'), 'utf8'));
    const income = JSON.parse(fs.readFileSync(path.join(__dirname, 'income.json'), 'utf8'));
    res.json({ expenses, income });
});
app.post('/api/login',(req,res)=>{
    const filePath = path.join(__dirname, 'users.json');
   const users = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const loginreq=req.body;
    const matcheduser=users.find(function(u){
            if(u.username==loginreq.username && u.password==loginreq.password && loginreq.username!=""){
                return true
            }
            else{
                return false
            }
    })
    console.log(matcheduser)
    if (matcheduser){
        res.json({ success: true, message: "Logged in!", username:matcheduser.firstname , bankbalance: matcheduser.bankbalance, monthlyincome:matcheduser.monthlyincome});
    }else{
        res.json({ success: false, message: "incorrect username or password.Please try again" });
    }

})

app.listen(3000,()=>{
    console.log('Server is running on port 3000')
})