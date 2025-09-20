const mongoose = require('mongoose')
const HealthRegister = new mongoose.Schema({
    name: String,
    mobileNo: String, 
    aadhaarNo: String,
    address: String
})

const RegisterModels = mongoose.model('HealthRegister', HealthRegister)

module.exports = RegisterModels