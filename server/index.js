let express=require('express');
let mongoose=require('mongoose');
require('dotenv').config();
const enquiryRoutes=require('./app/routes/web/enquiryRoutes');
let cors=require("cors")


let app=express();
app.use(cors())

app.use(express.json());

app.use('/api/web',enquiryRoutes);





mongoose.connect(process.env.dburl).then(()=>{
    console.log("DB connected");
}).catch((err)=>{
    console.log(err);
});

app.listen(process.env.port,()=>{
    console.log(`Server started on port ${process.env.port}`);
});
