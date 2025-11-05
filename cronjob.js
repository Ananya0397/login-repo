const cronjob=require('node-cron')
// cronjob.schedule('* * * * * *',()=>{
//     console.log('Execute every second')
// })
// cronjob.schedule('*/10 * * * * *',()=>{
//     console.log('Execute every 10 second')
// })
// cronjob.schedule('* */5 * * * *',()=>{
//     console.log('Execute every 5 minutes')
// })
const nodemailer=require('nodemailer')
const password="yukp cvdi pfqk fnzj"
async function sendEmail(){
    let transporter=nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:"mkananya15@gmail.com",
            pass:password
        }
    })
    const mailOptions={
        from:'<mkananya15@gmail.com',
        to:'gowdakushitha2005@gmail.com',
        subject:'Kushi kushiiii your food is ready',
        text:'Come and have it fast',
    }
    const info=await transporter.sendMail(mailOptions)
    console.log(info)
  
}
cronjob.schedule('*/10 * * * * *',()=>{
    console.log('Execute every 10 second')
    sendEmail()
})