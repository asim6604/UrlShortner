const mongoose=require('mongoose')
async function connectToMongo(){
    try {
    await mongoose.connect("mongodb://127.0.0.1:27017/shorturl")
        console.log("Connected to Mongodb");
        
    } catch (error) {
        console.log(error)
        
    }

}
module.exports=connectToMongo