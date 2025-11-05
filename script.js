
       function bmicheck(){
       const Weight=document.getElementById("weightinp").value
       const Height=document.getElementById("heightinp").value
       const Age=document.getElementById("ageinp")
       const heightininch=Height/100;
         const bmi= Weight/(heightininch*heightininch)
         const round=Math.floor(bmi)
         var msg=""
       if(Weight>0&&Height>0){
         
        if( round<18.0){
        msg="UNDER WEIGHT"}
        else if( round>18.0&& round<24.9){
        msg="HEALTHY"}
        else if( round>25.0&& round<29.9){
        msg="OVER WEIGHT"}
        else {
        msg="OBESE "
        }
        document.getElementById("result").innerHTML=`<p style="text-align:center"> ${ round}Kg ${msg}</p>`
       }
       else{
         
       alert('enter valid details')
         
       }
       
       }
        function reset(){
           const inpWeight=document.getElementById('weightinp').value=""
           const inpHeight=document.getElementById("heightinp").value=""
           const inpAge=document.getElementById("ageinp").value=""
           document.getElementById("result").innerHTML = "";
         
           
        }