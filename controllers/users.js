const User = require("../models/user")

module.exports.renderSignUpForm = (req,res) => {
    res.render("./users/signup.ejs");
}

module.exports.signup = async (req,res,next) => {
    try{
        let {username,email,password} = req.body;   
        let newUser = new User({email,username});
        let registeredUser = await User.register(newUser,password);
        // console.log(registeredUser);
        req.login(registeredUser,(err) => {
            if(err){
                next(err);
            }
            req.flash("success","You have successfully registered and logged in");
            res.redirect("/listings");
        })
    }catch(err){
        req.flash("error",err.message);
        res.redirect("/signup");
    }
};

module.exports.renderLoginForm = (req,res) => {
    res.render("./users/login.ejs");
};

module.exports.login = async (req,res) => {
    req.flash("success","Welcome back!");
    if(!res.locals.redirectUrl){
        res.redirect("/listings");
    }else{
        res.redirect(res.locals.redirectUrl);
    }
};

module.exports.logout = (req,res,next) => {
    req.logout((err) => {
        if(err){
            return next(err);
        }
        req.flash("success","You are logged out now!");
        res.redirect("/listings");
    })
};