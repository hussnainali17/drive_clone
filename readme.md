 "scripts": {
    "start" : "npm nodemon ./app.js",
    "test": "echo \"Error: no test specified\" && exit 1"
    
  },

we have to include this line   "start" : "npm nodemon ./app.js", in the package json in scripts as shown above 

to start the server with the cmd  ****************npm start*****************


-------------------------------------------------------------------------------------------------------------------
we can use express validor to validate is the data is correct

npm i express-validator





------------------------------------------------------

we use .env to store secret files as it is an industry standard  
we will write mongo db connect code in that file

to use this in the application we have to do setup

1-- npm i dotenv

2--write below code in the app.js file
const dotenv=require('dotenv');;
dotenv.config();

it will give you access in the application
our code remains secure in the .env file and it is not uploaded on the git hub

------------------------------------------------------
we will create an other file called .gitignore
we will add files like .env and node_modules in this files 



-------------------------------------------
  username:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        minlength:[3,'username must be at least 3 characters long']
    },

       minlength:[3,'username must be at least 3 characters long']
       here first parameter is 3 and second parameter
       should be string to display fault msg





------------------------------------------------------


you password is visbile to people who have access to your data base ,to keep you database  password secure you have to encrypt the password by using hasing

for this purpose you have to install package 
1--npm i bcrypt

------------------------------------------------
jwt(jsonwebtoken):
you have to use json web token 
user login in once and user remain authorized for other routes by using the jwt token
to install json web token 


1-- npm i jsonwebtoken




--------------------------------------------------

npm install @supabase/supabase-js
-------------------------------------------------------------------
AWS