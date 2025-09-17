let enquiryInser=require('../../models/enquiry.model');

    let dataenser=(req,res)=>{
        let {name,email,phone,message}=req.body;
        let enquiry=new enquiryInser({
            name:name,
            email:email,
            phone:phone,
            message:message
        });
enquiry.save().then((result)=>{
    res.send("Enquiry Inserted");
}).catch((err)=>{
    res.send("Error in Enquiry Insertion");
});

}

module.exports={dataenser};