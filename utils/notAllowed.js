

 export const notAllowed = (req,res)=>{
  return res.status(405).json({
    status:false,
    message:'method not allowed'
  })
}
