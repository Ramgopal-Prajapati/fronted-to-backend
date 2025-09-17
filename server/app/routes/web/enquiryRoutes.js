let express=require('express');
const { dataenser } = require('../../controller/web/enquirycontroller');

let enquiryrouter=express.Router();


enquiryrouter.post('/insert', dataenser)


enquiryrouter.get('/fetch',(req,res)=>{
    res.send("Enquiry Fetched");
});

module.exports=enquiryrouter;