const { getuser } = require("../auth");

async function restrict(req, res, next) {
  const uid = req.cookies.uid;
  console.log("restrict");
  const user = getuser(uid);

  

  if (req.path === "/login" || req.path === "/signup") {
    
  
    return next();
  }

  if (!uid) {
    req.authenticated = false;
    return next();
  }

 

  if (!user) {
    req.authenticated = false;
    req.user = null;
    return next();
  }

  req.user = user;
  req.authenticated = true;
  next();
}
function authorize(allowedRoles) {
  
  return function (req, res, next) {
      console.log("Authorize Middleware - Path:", req.path);
      console.log("User:", req.user);
      console.log("Authenticated:", req.authenticated);

      if (!req.authenticated) {
          return res.redirect('/login');
      }

      if (!allowedRoles.includes(req.user.role)) {
          return res.status(403).send('Forbidden');
      }

      next();
  };
}


module.exports = { restrict, authorize };


