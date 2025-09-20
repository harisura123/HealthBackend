const RegisterModel = require('../models/RegisterModel')
const Routes = require('express').Router()
require('dotenv').config

Routes.post('/Register', async (req, res) => {
    const {name, mobileNo, aadhaarNo, address} = req.body
    if (!name || !mobileNo || !aadhaarNo || !address){
        return res.json('User Information are Required!')
    }
    else{
        const UserReg = await RegisterModel.findOne({aadhaarNo: aadhaarNo})
        if (UserReg === null){
            await RegisterModel.create({name, mobileNo, aadhaarNo, address})
            res.json('User Register SuccessFully!')
        }
        else{
            res.json('Already Have A Account Please Login!')
        }
    }
})

Routes.post('/Login', async (req, res) => {
    const {aadhaarNo} = req.body 
    if (!aadhaarNo){
        return res.json('User Information are Required!')
    }else{
        const UserLogin = await RegisterModel.findOne({aadhaarNo: aadhaarNo})
        if (UserLogin === null){
            res.json("User Can't be Register,Please Register!")
        }else{
            res.json("Login SuccessFully!")
        }
    }
})

Routes.get('/RegisterData', async(req, res) => {
    const getMenu = await RegisterModel.find({})
    res.json(getMenu)
})

module.exports = Routes
