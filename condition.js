 let button=document.getElementById("btn");
 button.addEventListener("click",printfun)
 
 function printfun() {
               let result= document.getElementById("resultId");
               let input=document.getElementById("nameId").value;
               if(parseInt(input)%2==0){
                result.innerText="this is even";
               }else{
                 result.innerText="this is odd";
               }
                
            }

// age eligibility of voting
let button1=document.getElementById("btn1");
 button1.addEventListener("click",EligibleFun)
 
 function EligibleFun() {
               let voting= document.getElementById("votingId");
               let age=document.getElementById("ageId").value;
                if(parseInt(age)>=18){
                   voting.innerText="Eligible";
                }else{
                   voting.innerText="Not Eligible";
                }
            }

// maximum two number
let button2=document.getElementById("btn2");
 button2.addEventListener("click",MaxFun)
 
 function MaxFun() {
               let result= document.getElementById("checkId");
               let input=document.getElementById("firstnum").value;
               let input2=document.getElementById("secondnum").value;
                if(parseInt(input)>=(input2)){
                   result.innerText="first number is maximum";
                }else{
                   result.innerText="second number is maximum";
                }
            }

// p0siitive and nagative number
 let button3=document.getElementById("btn3");
 button3.addEventListener("dblclick",checkFun)
 
 function checkFun() {
               let result= document.getElementById("numberId");
               let input=document.getElementById("numId").value;
                if(parseInt(input)>0){
                   result.innerText="Positive";
                }else if(input==0){
                   result.innerText="Zero";
                }else{
                    result.innerText="Negative";
                }
            }
         
// grade exame result
 let button4=document.getElementById("btn4");
 button4.addEventListener("click",gradefun)
 
 function gradefun() {
               let result= document.getElementById("gradeId");
               let input=document.getElementById("scoreId").value;
                if(parseInt(input)>=90){
                   result.innerText="A+";
                }else if(input>=80){
                   result.innerText="B";
                }else if(input>=70){
                    result.innerText="C";
                }else if(input>=60){
                    result.innerText="D";
                }else{
                    result.innerText="Fail";
                }
            }

// divisible number
let button5=document.getElementById("btn5");
 button5.addEventListener("click",visiblefun)
 
 function visiblefun() {
               let result= document.getElementById("divisibleId");
               let input=document.getElementById("visibleId").value;
                if(parseInt(input)%5==0 && input%11==0){
                   result.innerText="divisible";
                }else{
                    result.innerText="not divisible";
                }
            }            
//  leap year 
let button6=document.getElementById("btn6");
 button6.addEventListener("click",leapfun)
 
 function leapfun() {
               let result= document.getElementById("leapId");
               let input=document.getElementById("yearId").value;
                if(parseInt(input)%4==0 && input%100!=0 || input%400==0){
                   result.innerText="leap year";
                }else{
                    result.innerText="not leap year";
                }
            }      
            
//   simple login system          
let button7=document.getElementById("btn7");
 button7.addEventListener("click",loginfun)
 
 function loginfun() {
               let result= document.getElementById("loginId");
               let input=document.getElementById("userId").value;
               let input2=document.getElementById("PasswordId").value;
               let userName="Abinaya";
               let Password="12345";
                if(input===userName&& input2===Password){
                   result.innerText="Login successfull";
                }else{
                    result.innerText="Invalid login";
                }
            }          
            
//    day finder         
let button8=document.getElementById("btn8");
 button8.addEventListener("click",dayfun)
 
 function dayfun() {
               let result= document.getElementById("finderId");
               let input=document.getElementById("dayId").value;
                if(input==1){
                   result.innerText="Sunday";
                }else if(input==2){
                    result.innerText="Monday";
                }else if(input==3){
                    result.innerText="Tuesday";
                }else if(input==4){
                    result.innerText="Wednesday";
                }else if(input==5){
                    result.innerText="Thursday";
                }else if(input==6){
                    result.innerText="Friday";
                }else if(input==7){
                    result.innerText="saturday";
                }else{
                    result.innerText="Invalid day"
                }
            }  
            
// trafic light            
let button9=document.getElementById("btn9");
 button9.addEventListener("click",traficfun)
 
 function traficfun() {
               let result= document.getElementById("lightId");
               let input=document.getElementById("colorId").value;
                if(input=="red"){
                   result.innerText="Stop";
                }else if(input=="Yellow"){
                    result.innerText="Ready";
                }else if(input=="Green"){
                    result.innerText="Go";
                }else{
                    result.innerText="Invalid color"
                }
            }  

// triangle
let button10=document.getElementById("btn10");
 button10.addEventListener("click",trianglefun)
 
 function trianglefun() {
               let result= document.getElementById("sideId");
               let input=document.getElementById("firstId").value;
               let input2=document.getElementById("secondId").value;
               let input3=document.getElementById("thirdId").value;
                if(input===input2&&input===input3){
                   result.innerText="this is Equilateral";
                }else if(input2===input3){
                   result.innerText="this is Isosceles";
                }else{
                    result.innerText="this is Scalene"
                }
            }  
            
            
let button11=document.getElementById("btn11");
 button11.addEventListener("click",BMIfun)
 
 function BMIfun() {
               let result= document.getElementById("calculationId");
               let input=parseInt(document.getElementById("weightId").value);
               let input2=parseInt(document.getElementById("heightId").value);
               let BMI=input/(input2*input2);
                if(BMI<=18.5){
                   result.innerText="this is Underweight";
                }else if(BMI<24.9){
                   result.innerText="this is Normal";
                }else if(BMI<30){
                    result.innerText="this is OverWight";
                }else{
                    result.innerText="this is Obese";
                }
            }  
              

// electricity
let button12=document.getElementById("btn12");
 button12.addEventListener("click",electricityfun)
 
 function electricityfun() {
               let result= document.getElementById("billId");
               let input=document.getElementById("amountId").value;
                if(input<=100){
                   result.innerText="2rs for one unit";
                }else if(input<=200){
                   result.innerText="4rs for one unit";
                }else{
                    result.innerText="6rs for one unit"
                }
            }      
            
//  character type            
let button13=document.getElementById("btn13");
 button13.addEventListener("click",strengthfun)
 
 function strengthfun() {
               let result= document.getElementById("password1Id");
               let input=document.getElementById("srengthId").value;
               let vowels="a";
               let digit="5";
               let special="@"
                if(input==vowels){
                   result.innerText="this is vowels";
                }else if(input==digit){
                   result.innerText="this is digit";
                }else if(input==special){
                    result.innerText="this is special char";
                }else{
                    result.innerText="this is consonant";
                }
            } 
                   
// Password check
let button14=document.getElementById("btn14");
 button14.addEventListener("click",characterfun)
 
 function characterfun() {
               let result= document.getElementById("password2Id");
               let input=document.getElementById("srength2Id").value;
               let letter="abi";
               let numbers="1234";
               let specialChar="@"
               if(input.length==8&&letter&&numbers&&specialChar){
               result.innerText= "strong"
               }else if(input.length==7&&letter&&numbers&&specialChar){
                result.innerText="Medium";
               }else{
                result.innerText="Week";
               }
            }

// shop discount logic
let button15=document.getElementById("btn15");
 button15.addEventListener("click",shopsun)
 
 function shopsun() {
               let result= document.getElementById("shopId");
               let input=document.getElementById("discountId").value;
               if(input>=1000){
                result.innerText="10%";   
               }else if(input>=500){
               result.innerText="5%";
               }else{
                result.innerText="0%";
               }
            }

// exam result
let button16=document.getElementById("btn16");
 button16.addEventListener("click",examsun)
 
 function examsun() {
               let result= document.getElementById("examId");
               let input=document.getElementById("attendanceId").value;
                    if(input==75){
                    result.innerText="Withheld";
                    }else if(input>75){
                     result.innerText="pass"; 
                    }else{
                     result.innerText="fail";
                    }
                }


let button17=document.getElementById("btn17");
 button17.addEventListener("click",calculatorfun)
 
 function calculatorfun() {
               let result= document.getElementById("simpleId");
               let input=parseInt(document.getElementById("calculatorId").value);
               let input2=parseInt(document.getElementById("calculatorI2d").value);
               let operator="*";
               if(operator==="+"){
                result.innerText=input+input2;
               }else if(operator==="-"){
                result.innerText=input-input2;
               }else if(operator==="*"){
                result.innerText=input*input2;
               }else if(operator==="/"){
                result.innerText=input/input2;
               }else if(operator==="%"){
                result.innerText=input%input2;
               }else{
                result.innerText="invalid operator";
               }
            }

            
// mini two number
let button18=document.getElementById("btn18");
 button18.addEventListener("click",MiniFun)
 
 function MiniFun() {
               let result= document.getElementById("miniId");
               let input=document.getElementById("firstnum1").value;
               let input2=document.getElementById("secondnum1").value;
               let input3=document.getElementById("thirdnum1").value;
                if(parseInt(input)<input2){
                   result.innerText="first number is maximum";
                }else if(input2<input3){
                   result.innerText="second number is maximum";
                }else if(input3<input){
                    result.innerText="third number is maximum";
                }
            }

                        
// add number
let button19=document.getElementById("btn19");
 button19.addEventListener("click",addfun)
 
 function addfun() {
               let result= document.getElementById("addId");
               let input=parseInt(document.getElementById("num1Id").value);
               let input2=parseInt(document.getElementById("num2Id").value);
               result.innerText=input+input2;
             
            }

                                    
// boolean value
let button20=document.getElementById("btn20");
 button20.addEventListener("click",Booleanfun)
 
 function Booleanfun() {
               let result= document.getElementById("booId");
               let input=parseInt(document.getElementById("booleanId").value);
               if(input%2==0){
               result.innerText="true";
               }else{
                result.innerText="false"
               }
            }

// three maximum number
let button21=document.getElementById("btn21");
 button21.addEventListener("click",maximumfun)
 
 function maximumfun() {
               let result= document.getElementById("maximumId");
               let input1=parseInt(document.getElementById("maximum1Id").value);
               let input2=parseInt(document.getElementById("maximum2Id").value);
               let input3=parseInt(document.getElementById("maximum3Id").value);
               if(input1>input2){
               result.innerText="First num is maximum";
               }else if(input2>input3){
                result.innerText="Second num is maximum"
               }else{
                result.innerText="Third num is maximum"
               }
            }

                                                
// string reverse
let button22=document.getElementById("btn22");
 button22.addEventListener("click",stringfun)
 
 function stringfun() {
               let result= document.getElementById("stringId");
               let input=document.getElementById("strId").value;
               result.innerText=input.split('').reverse().join('');
            }

// score function
let button23=document.getElementById("btn23");
 button23.addEventListener("click",scorefun)
 
 function scorefun() {
               let result= document.getElementById("fun1Id");
               let input=parseInt(document.getElementById("funId").value);
               if(input>=90){
               result.innerText="A+";
               }else if(input>=80){
                result.innerText="B"
               }else if(input>=70){
                result.innerText="C"
               }else if(input>=60){
                result.innerText="D"
               }else{
                 result.innerText="Fail"
               }
            }