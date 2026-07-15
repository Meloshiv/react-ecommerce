const calculatePercentage=(cur,pre)=>{
 if(pre==0){
   return cur*100
 }
   const percentageChange= (cur-pre)/pre*100; 
  
   return parseInt(percentageChange)
}
module.exports =calculatePercentage;