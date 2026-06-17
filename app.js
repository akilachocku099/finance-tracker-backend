const express=require('express')
const app=express()
const fs=require('fs')
const path=require('path')
const cors = require('cors');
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
app.get('/api/spendings',(req,res)=>{
    const filePath = path.join(__dirname, 'expenses.json');
   const expenses = JSON.parse(fs.readFileSync(filePath, 'utf8'));
   res.json(expenses)
})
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
        res.json({ success: true, message: "Logged in!" });
    }else{
        res.json({ success: false, message: "incorrect username or password.Please try again" });
    }

})

app.listen(3000,()=>{
    console.log('Server is running on port 3000')
})