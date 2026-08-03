const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");

const app = express();
const port = 4000;

app.use(express.json());

app.use(cors());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);


mongoose.connect("mongodb://localhost:27017/ministore")
  .then(() => {
    console.log("Mongodb Connected")
  })

  .catch((error) => {
    console.log(error);

  });

const userSchema = new mongoose.Schema(
  {

    fullname: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true

    },

    password: {
      type: String,
      required: true
    },


  },
  {
    timestamps: true
  }
);

//model
const User = mongoose.model("User", userSchema);


app.post('/signup', async (req, res)=>{
    try {
          const user = await User.create(req.body);
          res.status(201).json({
            message : "Data added successfully",
            user : user
          })

    } catch (error) {
      res.status(500).json({
          message : error.message
      })
    }
})


app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "No account found with this email" });
    }

    // NOTE: this compares plain text passwords. If you hash passwords with
    // bcrypt on register, use bcrypt.compare(password, user.password) here instead.
    if (user.password !== password) {
      return res.status(401).json({ message: "Incorrect password" });
    }

    res.status(200).json({
      message: "Login successful",
      user: { fullname: user.fullname, email: user.email }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
})


const feedbackSchema = new mongoose.Schema(
  {

    fullname: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true
      // removed unique: true — a person should be able to send more than
      // one contact message from the same email address
    },

    subject: {
      type: String
    },

    message: {
      type: String,
      required: true
    },


  },
  {
    timestamps: true
  }
);

//model
const Feedback = mongoose.model("Feedback", feedbackSchema);



app.post('/contact', async (req, res)=>{
    try {
          const feedback = await Feedback.create(req.body);
          res.status(201).json({
            message : "Feedback send successfully",
            feedback : feedback
          })

    } catch (error) {
      res.status(500).json({
          message : error.message
      })
    }
})



app.listen(port, () => {
  console.log(`express is running`)
})

//first Route (GET)
// app.get('/', (req, res) => {
//   res.send('this is Home')
// })

// app.get('/about', (req, res) => {
//   res.send('this is about')
// })
// app.get('/project', (req, res) => {
//   res.send('this is  project')
// })
// app.get('/services', (req, res) => {
//   res.send('this is Services')
// })
// app.get('/contact', (req, res) => {
//   res.send('this is contact')
// })

// app.get('/api2', (req, res) => {
//   res.json({message: "hellow API2"})
// })



// app.get('/api', (req, res) => {
//   res.json([
//     {
//         name: "Ahmed",
//         email: "ahmed@gmail.com",
//         status: "developer",
//     },

//     {
//         name: "Ali",
//         email: "ali@gmail.com",
//         status: "backend developer",
//     },

//     {
//         name: "fahad",
//         email: "fahad@gmail.com",
//         status: "frontend developer",
//     }
//   ])
// })


//middleware Function
// const check = (req, res,next)=>{
//   console.log("Checking....");
//   next();

// }


// app.get('/profile', check, (req, res) => {
//   res.send('this is Home')
// })



// const ageCheck = (req, res, next)=>{

//   const age  = req.query.age;

//   if(!age){
//     return res.send("Please Enter Your Age")
//   }

//   if(age < 18){
//     return res.send("Your are not Eligible")
//   }

//   next();

// }

// app.get('/home', ageCheck, (req, res) => {
//   res.send('this is Home')
// })




// app.use(express.json());

// //first Route (POST)
// app.post('/users', (req, res) => {

//     // console.log(req.body);
//   const name = req.body.name
//   res.send(`Welcome ${name}`)

// })


//JSON DATA KO READ KRNY K LIYE
// app.use(express.json())
//route (POST)
// let allStudents = []

// app.post('/students', (req, res) => {

//   const student = {
//     id: allStudents.length + 1,
//     name: req.body.name,
//     course: req.body.course
//   }

//   allStudents.push(student)

//   res.json({
//     message: "student added successfully",
//     student: allStudents
//   })


// })



// app.get('/students', (req, res) => {
//   res.json(allStudents)
// })


// app.put('/students/:id', (req, res) => {

//    student = allStudents.find(
//     s => s.id == req.params.id);

//   if (!student) {
//     return res.send("Student Not Found")
//   }

//   student.name = req.body.name;
//   student.course = req.body.course;

//   res.json({
//     message: "student updated successfully",
//     student: allStudents
//   })

// })


// app.delete('/students/:id', (req, res) => {


//     const newdata = allStudents.filter(
//     s => s.id !== Number(req.params.id));

//   res.json({
//     message: "student delete successfully",
//     student: newdata
//   })

// })



// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })