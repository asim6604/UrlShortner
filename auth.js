const jwt=require('jsonwebtoken');


function setuser(user) {
    const userData = {
        id: user.id,
        Name:user.Name,
        Email:user.Email,
        Password:user.Password,
        role:'Normal'
        
        // Add other user properties as needed
    };
    return jwt.sign(userData, 'hi this time i am gonna do this');
}

function getuser(token) {
    if (!token) {
        return null;
    }
    try {
        return jwt.verify(token, 'hi this time i am gonna do this');
    } catch (err) {
        return null;
    }
}

module.exports = {
    setuser,
    getuser
};