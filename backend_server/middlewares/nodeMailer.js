import nodemailer from 'nodemailer'

console.log('nodeamiler midlewalre called')
export const transforter = nodemailer.createTransport({
    service : "gmail",
    auth : {
        user : "mernstackdevv@gmail.com",
        pass : "opriidznqqkbyzrm"
    }
})

export const sendMail = async (to , subject , text)=>{
    console.log(to,subject,text)
    console.log('send mail funciton called')
  const sent = await  transforter.sendMail({
        from : "mernstackdevv@gmail.com",
        to : `${to}`,
        subject : `${subject}`,
        text : `${text}`
    })
    console.log(sent)
}


export default sendMail