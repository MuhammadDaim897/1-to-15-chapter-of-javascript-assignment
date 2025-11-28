// chapter 1
// alert("Error! please enter a valid password.")
// alert("Welcome to JS land...\n\nHappy coding!")


// alert("welcome to JS land...\n")
// alert("Happy coding!\n\nprevent this page from creating additional dialogues")
// alert("Hello...I can run JS through my web browser's consol")



// chapter 2

// var userName="Daim"
// var age="15 years old"
// var Occupation="Full stack developler"
// alert(userName)
// alert(age)
// alert(Occupation)

// var message="PIZZA\nPIZZ\nPIZ\nPI\nP"
// alert(message)

// var email="daim@gmail.com"
// alert("My Email address is "+email)

// var book="A smarter way to learn Javascript"
// alert(book)

// var dom="yah! I can write Html content through Javascript"
// document.writeln(dom)

// var line=""
// alert("“▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬”")

// chapter 3

// var age="I am 15 years old"
// alert(age)

// var visitcount=localStorage.getItem('visitcount')
// if(visitcount=== null){
//     visitcount=1;
// }else{
//     visitcount=parseInt(visitcount)+1;
// }

// localStorage.setItem('visitcount',visitcount);
// alert(`You have visited this site ${visitcount} times`);


// var birthYear=1990
// document.writeln(`Your birthYear is ${birthYear}`)
// document.writeln(`<br>The type of my declared variable is ${typeof birthYear}`)

// var visitorName="Jhon Doe"
// var ProductTitle="XYZ clothing store"
// var Quantity="5 T-shirt(S)"
// document.writeln(`<br>${visitorName} ordered ${Quantity} on ${ProductTitle}`)

// chapter 4

// var Numbers="Numbers",$and="$and",__="__",letter="letter",$="$",_="_",sesitive="sensitive",Keywords="Keywords";

// document.writeln(`Variable names can only contain ${Numbers}, ${$and}, ${__}.For example $my_1stVariable <br>Variables must begin with a ${letter} , or ${_}. For example $name, _name or name <br>
//  Variable names are case ${sesitive} <br>
//  Variable names should not be JS ${Keywords}`);


// chapter 5

// document.writeln("<h2>First one</h2>")
// var a=6;
// var b=7;
// var c=a+b;
// var d=a-b;
// var e=a*b;
// var f=a/b;
// var g=a%b;
// document.writeln(`Sum of ${a} and ${b} is ${c}`)
// document.writeln(`<br>Subtraction of ${a} and ${b} is ${d}`)
// document.writeln(`<br>Muliplicatin of ${a} and ${b} is ${e}`)
// document.writeln(`<br>Divison of ${a} and ${b} is ${f}`)
// document.writeln(`<br>Mode of ${a} and ${b} is ${g}`)

// // second one 
// document.writeln("<h2>Second one</h2>")

// var myvariable;
// alert("Value after variable declaration is "+myvariable)
// // document.writeln(``);
// var myvariable=5;
// alert("Initial value is " +myvariable)
// // document.writeln(`<br>`);
// myvariable++;
// alert("Value after Increment is"+myvariable)
// // document.writeln(`<br> `)
// myvariable+=7;
// alert("Value after additioon is "+myvariable)
// // document.writeln(`<br>`)
// myvariable--;
// alert("Value after decrement is"+myvariable)
// // document.writeln(`<br> `)
// myvariable%=3;
// // alert(")
// document.writeln(`<br>The remainder is: `+myvariable)

// // third one 
// document.writeln("<h2>Third one</h2>")
// var price=600;
// var quatity=5;
// var c=price*quatity;
// document.writeln(`Total cost to buy ${quatity} tickets to a movie is ${c} PKR`)


// // fourth one


// function showTable() {
//   let num = document.getElementById('numInput').value;
//   let output = "Table of " + num + "<br>";
//   for (let i = 1; i <= 10; i++) {
//     output += num + " x " + i + " = " + (num * i) + "<br>";
//   }
//   document.getElementById('tableOutput').innerHTML = output;
// }

// fifth one
	

    // function showTable() {
    //   const n = document.getElementById('num').value;
    //   if (!n) return alert('Please enter a number');
    //   let html = `<table><caption>Table of ${n}</caption>`;
    //   for (let i = 1; i <= 10; i++) {
    //     html += `<tr><td>${n} × ${i}</td><td>=</td><td>${n * i}</td></tr>`;
    //   }
    //   html += '</table>';
    //   document.getElementById('out').innerHTML = html;
    // }

// sixth one

	// 	Celcius to Fahrenhiet
	// var celcius=25
	// var fahrenHiet=(celcius*9/5)+32
	// document.writeln(`${celcius}°C is ${fahrenHiet}°F`)

	// 	Fahrenhiet to celcius
	// var fahrenHiet2=70;
	// var cel=(fahrenHiet2-32)*5/9
	// document.writeln(`<br>${fahrenHiet2}°F is ${cel}°C`)

// seventh one

    // document.writeln(`<h1>Shopping cart</h1><br>`)
    // var Item1=650
    // var Item2=100
    // var Quantity1=3
    // var Quantity2=2
    // var Charges=100
    // var totalCost=(Item1*3 + Item2*2 +Charges)
    // document.writeln(`Price of Item1 is `+ Item1)
    // document.writeln(`<br>Quantity if Item1 is `+Quantity1)
    // document.writeln(`<br>Price of Item2 is `+ Item2)
    // document.writeln(`<br>Quantity if Item2 is `+Quantity2)
    // document.writeln(`<br>Total cost of your order is ` + totalCost)

    // eight one

        // var totalMarks=1100;
        // var marksObtained=+prompt("Enter Your Obtained Marks");
        // var Percentage=(marksObtained/1100)*100
        // // if(marksObtained>=80){
        //     document.writeln("Your Total marks "+totalMarks)
        //     document.writeln("<br>Your obtained marks "+marksObtained)
        //     document.writeln("<br>Your Percentage is : "+Percentage)

        // Night one

        // document.writeln("<h1>Total currency in PKR</h1>")
        // var tenDollars=280.70*10
        // var Riyals=74.85*25
        // var pkr=(tenDollars+Riyals)
        // document.writeln("<br>Total currency in PKR of 1 usdollar and 25 riyals is "+pkr)
    
        // ten one

        // num=10;
        // result=((num+5)*10)/2
        // document.writeln("Result : "+result)

        // Elleven one

        // var currentyear=new Date().getFullYear();
        // var birthYear=2006;
        // var ageIfHadBirthday=currentyear - birthYear;
        // var ageIfHadNotBirthday=ageIfHadBirthday-1;
        // document.writeln("<h1>Age Calculator</h1>")
        // document.writeln(`<br>current Year is : ${currentyear}`)
        // document.writeln(`<br>your birthday is : ${birthYear}`)
        // document.writeln(`<br>your age is : ${ageIfHadNotBirthday}`)

        // Twelve one

        // var radius=5;
        // var cicumference=(2*3.142*5);
        // var area=3.142*(5*5)
        // document.writeln(`<h1>The Geometrizer</h1>`)
        // document.writeln(`<br>Radius of a circle : ${radius}`)
        // document.writeln(`<br>The Circumference is : ${cicumference}`)
        // document.writeln(`<br>The area is : ${area}`)

        // Thirteen one
        
        // document.writeln("<h1>Lifetime Supply Calculator</h1>")
        // var snack="Chocolate Chip";
        // var currAge=18;
        // var maxAge=65-currAge;
        // var maxSnacks=3;
        // var wholeLife=maxSnacks*365*maxAge;
        // document.writeln(`<br>Favorite Snack : ${snack}`)
        // document.writeln(`<br>Current Age : ${currAge} after subtraction of current age.`)
        // document.writeln(`<br>Estimated Maximum Age : ${maxAge}`)
        // document.writeln(`<br>Amount of Snacks per day : ${maxSnacks}`)
        // document.writeln(`<br>You will need ${wholeLife} ${snack} to last you until of ${maxAge} Years`);

        // Chapter 6 to 9
            
            // first one
        
        //     var a=10;
        // document.writeln(`Result:<br>`)
        // document.writeln(`The Value of a is : ${a}`)
        // document.writeln(`<br>..................................................<br>`)

        // document.writeln(`<br>The value of ++a is : ${++a}`)
        // document.writeln(`<br>Now the value of a is : ${a}<br>`)

        // document.writeln(`<br>The value of a++ is : ${a++}`)
        // document.writeln(`<br>Nw the value of a is : ${a}<br>`)

        // document.writeln(`<br>The value of --a is : ${--a}`)
        // document.writeln(`<br>Now the value of a is : ${a} <br>`)

        // document.writeln(`<br>The Value of a-- is : ${a--}`)
        // document.writeln(`<br>Now the value of a is : ${a}`)

        // Second one
        
        // var a=2,b=1;
        // document.writeln(`a = : ${a}`)
        // document.writeln(`<br>b = : ${b}`)

        // var result= --a - --b + ++b + b--;
        // document.writeln(`<br>Result is : ${result}`)

        // Third one

    //     var num=+prompt("Enter a Number")
    // document.writeln(`Hello my ${num} cousin`);

    // fourth one

    // var input=prompt("Enter a number for the multiplication table")
    // var n=Number(input)
    // if(isNaN(n) || n===0)n=5;   //default 5
    //     {
    //         document.writeln(`<table>`)
    //         document.writeln("<tr><th colspan='2'> Table of :" + n + " </th></tr>"   )
    //         for(var i=1;i<=10;i++){
    //             document.writeln('<tr><td>'+n+'x'+i+'</td></tr>'+(n*i)+'</td></tr>');
    //         }
    //         document.writeln(`</table>`);
            
    //     }

    // Fifth one

//     var a=prompt("Enter Your First Subject");
//     var b=prompt("Enter Your Second Subject");
//     var c=prompt("Enter Your Third Subject");
//     var d=100;
//     var e=+prompt(`Enter Your Obtained Marks out of ${d} for ${a}`);
//     var f=+prompt(`Enter Your Obtained Marks out of ${d} for ${b}`);
//     var g=+prompt(`Enter Your Obtained Marks out of ${d} for ${c}`);
//     var Percentage=(e/d*100+"%");
//     var per2=(f/d*100+"%");
//     var per3=(g/d*100+"%");
//     var comPercent=300/e+f+g/300*100;
//     document.writeln(`
//  <table class="table">
//   <thead>
//     <tr>
//       <th scope="col">#</th>
//       <th scope="col">Subject</th>
//       <th scope="col">Total Marks</th>
//       <th scope="col">Obtained Marks</th>
//       <th scope="col">Percentage</th>
//       </tr>
//   </thead>
//   <tbody>
//     <tr>
//       <th scope="row">1</th>
//       <td>${a}</td>
//       <td>${d}</td>
//       <td>${e}</td>
//       <td>${Percentage}</td>
//     </tr>
//     <tr>
//       <th scope="row">2</th>
//       <td>${b}</td>
//       <td>${d}</td>
//       <td>${f}</td>
//       <td>${per2}</td>
//     </tr>
//     <tr>
//       <th scope="row">3</th>
//       <td>${c}</td>
//       <td>${d}</td>
//       <td>${g}</td>
//       <td>${per3}</td>
//     </tr>
//     <tr>
//     <th scope="row">
//     <td colspan="2" align="center">${d+d+d}</td>
//     <td>${e+f+g}</td>
//     <td>${comPercent}</td>
//     </th>
//     </tr>
//   </tbody>
// </table>           

//         `)

    // Chapter 10 to 11
        // First one
    // var userInput=prompt("Enter the city name")
// // cityName=(Karachi);
// if(userInput==="Karachi"){
//     document.writeln("Welcome to the city of lights")
// }

        // Second one

    // var m=prompt("Enter Your Gender")
    // if(m==="Male" || m==="M"){
    //     document.writeln(`<h1>Good Morning sir!</h1>`)
    // }
    // else if(m==="Female" || m==="F"){
    //     document.writeln(`<h1>Good Morning Mam'm</h1>`)
    // }

    // Third one

//     var green=("Green Color")
//     var red=("Red Color")
//     var yellow=("Yellow Color")

//     document.writeln(`
//         <table class="table">
//   <thead>
//     <tr>
//       <th scope="col">Signal color</th>
//       <th scope="col">Message</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr>
//       <td>${green}</td>
//       <td>Move now</td>
//     </tr>
//     <tr>
//       <td>${red}</td>
//       <td>Must stop</td>
//     </tr>
//     <tr>
//       <td>${yellow}</td>
//       <td>Ready to move</td>
//     </tr>
//   </tbody>
// </table>`)

// Fourth one

      // var fuel=+prompt("Enter Remaining fuel of your car")
      // if(isNaN(fuel)){
      //   alert("Enter Only number");
      // }  
      // else if(fuel<0.25){
      //     document.writeln("please refill the fuel in your car")
      // }
      // else if(fuel>0.25){
      //   document.writeln("you dont need to do anything")
      // }

      // Fifth one
  
//    var a = 4; 
// if (++a === 5){ 
// alert("given condition for variable a is true"); 
// }
//       var b = 82; 
// if (b++ === 83){ 
// alert("given condition for variable b is false"); 
// } 


// var c = 12; 
// if (c++ === 13){ 
// alert("condition 1 is false"); 
// } 
// if (c === 13){ 
// alert("condition 2 is wrong"); 
// } 
// if (++c < 14){ 
// alert("condition 3 is false"); 
// } 
// if(c === 14){ 
// alert("condition 4 is false"); 
// } 

// var materialCost = 20000; 
// var laborCost = 2000; 
// var totalCost = materialCost + laborCost; 
// if (totalCost === laborCost + materialCost){ 
// alert("The cost equals"); 
// } 

// if (true){ 
// alert("True"); 
// } 
// if (false){ 
// alert("False"); 
// } 


// if("car" < "cat"){ 
// alert("car is smaller than cat"); 
// }
    
// sixth one


// var englishMarks = +prompt("Enter your English Marks");
// var PhysicMarks = +prompt("Enter Your Physic Marks");
// var MathsMarks = +prompt("Enter Your Maths Marks");

// var totalMarks = 300;
// var totalSubjects = englishMarks + PhysicMarks + MathsMarks;


// if (isNaN(totalSubjects)) {
//     alert("Enter only numbers");
// } 
// else {

//     var per = totalSubjects / totalMarks * 100;
//     var grade = "";
//     var remarks="";

//     if (per >= 80) {
//         grade = "A1";
//       remarks="Excellent";
//     } 
//     else if (per >= 70) {
//         grade = "A";
//         remarks="Good";
//     } 
//     else if (per >= 60) {
//         grade = "B";
//         remarks="You need to improve";
//     } 
//     else {
//         grade = "Fail";
//         remarks="sorry";
//     }
//     document.writeln(`<h1 style="background-color: darkgoldenrod; ">Simple Marksheet Generator</h1>`)
//     document.writeln("Total Marks: " + totalMarks + "<br>");
//     document.writeln("Obtained Marks: " + totalSubjects + "<br>");
//     document.writeln("Percentage: " + per + "%<br>");
//     document.writeln("Grade: " + grade + "<br>");
//     document.writeln("Remarks: "+remarks)
// }
// Seventh one

// var SecretNumber=Math.floor(Math.random ()*10)+1;
// var guess=parseInt(prompt("Guess the secret Number(1 to 10)"))

// if(guess===SecretNumber){
//     alert("Bingo Correct answer")
// }
// else if(guess+1===SecretNumber || guess-1===SecretNumber){
//     alert("Close Enough to the correct answer");
// }
// else{
// alert(`Sorry the secret number was ${SecretNumber}`)
// };

// Eight one

// var num=prompt("Enter the number")

// num=Number(num)

// if(num %3 == 0){
// alert(num+"divisible by 3")
// }
// else {
// console.log(num+"is not divisible by 3")
// }


// Ninght one

//     var num=prompt("Enter Number")
//     num=Number(num)
//     if(num % 2 ==0)
// {
//     alert(num+" is even")
// }
// else{
// alert(num+" is not even")
// }

// Tenght one

// var T=prompt("Enter Todyas Temprature")
// if(T>=40){
// alert(T+" It is too hot outside")
// }
// else if(T>=30){
// alert(T+" The weather today is normal")
// }
// else if(T>=20){
// alert(T+" Today Weather is cool")
// }
// else if(T>=10){
// alert(T+ " !OMG todays weather is so cool")
// }

// Eleventh one

    // var num1=prompt("Enter First Number")
    // var num2=prompt("Enter Second Number")
    // var operation=prompt("Enter operations (+,-,*,/,%)")
    // var result;
    // if(operation === '+'){
    //     result=num1+num2;
    // }
    // else if(operation === '-'){
    //     result= num1-num2;
    // }
    // else if(operation === '*'){
    //     result=num1*num2;
    // }
    // else if(operation === '/'){
    //     if(operation !== 0){
    //         result=num1/num2;
    //     }
    //     else{
    //     result="Error: Division by zero";    
    //     }
    // }
    // else if(operation === '%'){
    //     if(operation !== 0){
    //         result = num1 % num2
    //     }
    //     else{
    //         result="Error: Modulus by Zero";
    //     }
    // }else{
    //     result="Invalid operation"
    // }
    // alert("Result: " + result);

    // Chapter 12 to 13
    
    // First one

    // var num=prompt("Enter your number")

    // if(num.length !== 1){
    //     alert("please enter only number")
    // }else{
    //     var code=num.charCodeAt(0);

    //     if(code>=48 && code<=57){
    //         alert("The input is a number")
    //     }
    //     else if(code>=65 && code<=90){
    //         alert("The input is an uppercase")
    //     }
    //     else if(code>=97 && code<=122){
    //         alert("The input is a lower case")
    //     }
    //     else{
    //         alert("The input is niether a number nor a letter")
    //     }
    // }
    // Second one

    // var num1=+prompt("Enter First number")
    // var num2=+prompt("Enter second number")
    
    // if(isNaN(num1) && isNaN(num2)){
    //     alert("Check your numbers")
    // }
    // else if(num1>num2){
    //     alert("first number is greater than second number")
    // }
    // else if(num2>num1){
    //     alert("second number is greater than first number")
    // }
    // else if (num1 == num2){
    //     alert("Numbers are Equals")
    // }
    // else{
    //     alert("Numbers are wrong")
    // }

    // third one

    // var checkNumber=+prompt("Enter the number to check")

    // if(checkNumber > 0){
    //     alert("The number is positive")
    // }
    // else  if(checkNumber < 0){
    //     alert("The numebr is negative")
    // }
    // else if(checkNumber === 0){
    //     alert("given number is equal to zero")
    // }
    // else{
    //     alert("Invalid Input! enter a valid number")
    // }

    // fourth one

//     let ch = prompt("Enter a single character:");

// // Convert to lowercase to handle both A and a
// ch = ch.toLowerCase();

// if (ch.length !== 1) {
//     console.log("Please enter only one character!");
// }
// else if (
//     ch === 'a' ||
//     ch === 'e' ||
//     ch === 'i' ||
//     ch === 'o' ||
//     ch === 'u'
// ) {
//     console.log(true);   // It is a vowel
// }
// else {
//     console.log(false);  // It is not a vowel
// }


    // Fifth one
    
    // var pass1=("helloworld");
    // var pass2=prompt("Enter Your Password")

    // if(pass2 == ""){
    //     alert("Enter Your Password")
    // }
    // else if(pass1 == pass2){
    //     alert("Correct! The Password that you have entered matches the original password")
    // }
    // else if(pass1 !== pass2){
    //     alert("Incorrect Password!")
    // }
    // Sixth one

//  var greeting; 
// var hour = prompt("enter hours"); 
// if (hour < 18) { 
// greeting = "Good day";
// alert(greeting) 
// }
// else {
// greeting = "Good evening";
// alert(greeting) 
// }

// Seventh one


        // var time=prompt(`Enter Time in 24 hours format`);
        // if(time >= 0 && time < 1200){
        //     alert("Good Morning!")
        // }
        // else if(time >= 1200 && time < 1700){
        //     alert("Good afternoon!")
        // }
        // else if(time >= 1700  && time < 2100){
        //     alert("Good Evening!")
        // }
        // else if(time >=2100 && time <2359){
        //     alert("Good night!")
        // }else{
        //     alert("Invalid Syntax")
        // }

            // chapter 14,15,16

        // first one

    // var array=[
    // array.push("ali")
    // array.push("sara")
    // console.log(array)
// ]
        // second one

    // var array={
    //     name:"Daim",
    //     Age:"18",
    //     class:"Intermediate"
    // }
    // console.log(array)

    // Third 
    
    // var names=[ "Ahmed" ,
    //         "Sara" , 
    //         "Ali" 
    // ] 
    // console.log(names)

    // Fourth one

    // var numbers = [1, 2, 3, 4, 5];
    // console.log(numbers)

    // Fifth one

        // var boolean=[true,false,true,false]
        // console.log(boolean)

        // Sixth one

            // var mixedArray=[
            //     10,
            //     "Hello wolrd",
            //     true
                
            // ]
            // console.log(mixedArray)

            // Seventh one

            // var array=[
            //     firstqul="1)SSC",
            //     secondqul="2)HSC",
            //     thirdqul="3)BCS",
            //     fourthqul="4)BS",
            //     fifthqul="5)BCOM",
            //     sixthqul="6)MS",
            //     seventhqul="7)M.phil.",
            //     eightqul="8)PHD"
            // ]
            // document.writeln("Qualifications:<br><br>")
            // document.writeln(`${firstqul} <br> ${secondqul} <br>${thirdqul} <br> ${fourthqul} <br> ${fifthqul} <br> ${sixthqul} <br> ${seventhqul} <br> ${eightqul}`);

            // Eight one

            // var names=[
            //     "amir",
            //     "Sara",
            //     "Jhon"
            // ]
            // var scores=[
            //     230,
            //     250,
            //     300
            // ]
            // document.writeln("<h1>Students Result:</h1><br>")
            // var totalMarks=500;

            // for(i=0; i < 3; i++){
            //  var Percentage=(scores[i] / totalMarks * 100)
             
            //  document.writeln("Name: " + names[i]+"<br>");
            //  document.writeln("Score: " + scores[i]+"<br>");
            //  document.writeln("percentage: " + Percentage.toFixed(2) + "%"+"<br>");
            // }

            // Ninght one

            // var colors=["blue","green","yellow"]
            // alert("Initial Colors: "+colors);

            // var colorstart=prompt("Enter a color to add to the beginning");
            // colors.unshift(colorstart);
            // alert("After adding to the beginning: "+colors);

            // var colorEnd=prompt("Enter a color to add to the end")
            // colors.push(colorEnd)
            // alert("After adding to the end: "+colors)

            // colors.unshift("purplr","white")
            // alert("After adding two colors to the beginning: "+colors)

            // colors.shift();
            // alert("After deleting first color: "+colors);

            // colors.pop();
            // alert("After deleting last color: "+colors);

            // var indexAdd=parseInt(prompt("Enter Index to add colors: "))
            // var colorAdd=prompt("Enter color to add:")
            // colors.splice(indexAdd,0,colorAdd);
            // alert("After adding color at index "+indexAdd+" : "+colors)

            // var indexDelete=parseInt(prompt("Enter index to delete colors: "));
            // var deletecolor=parseInt(prompt("How many colors to delete ?"));
            // colors.splice(indexDelete,deletecolor);
            // alert("After deleting colors: "+colors);

            // document.writeln(`${colors}`)

            // tenght one

            // var scores=[10,10,40,50,44,61,43]
            
            // alert("Original scores: "+scores)
          
            // document.writeln(`Scores of students: `+scores)
              
            // scores.sort((a,b)=> a-b)

            // document.writeln(`<br>Ordered scores of students: `+scores)

            // Eleven one

            // var cities=["karachi","Lahore","Quetta","Peshawar","Islamabad",]
            // var selectedCities=cities.slice(0,3)

            // document.writeln("<h1>Cities Name:<br></h1> "+cities);
            // document.writeln("<br> <h1>selected cities list:</h1> "+selectedCities);

            // tewelve one

            // var arr=["This","is","my","cat"]
            // document.writeln(`<h1>ARRAY:<br>${arr}<br><br></h1>`)

            // var arr1=["This is my cat"]
            // document.writeln(`<h1>String:<br>${arr1}</h1>`)

            // Thirteen one
            
        //    var queue=[];

        //    queue.push("Keybaord"),
        //    queue.push("Monitor"),
        //    queue.push("Printer")
        //    queue.push("Mouse")
        //    document.writeln(queue)
        // // access value in fifo order
        // document.writeln("OUT:<br>")    
        // document.writeln(queue.shift()+"<br>")
        //     document.writeln("OUT:<br>")
        //     document.writeln(queue.shift()+"<br>")
        //    document.writeln("OUT:<br>")
        //     document.writeln(queue.shift()+"<br>")
        //     document.writeln("OUT:<br>") 
        //    document.writeln(queue.shift())

        // Fourteen one

        // var queue=[];
        // document.writeln("<h1>Devices</h1>")
        // queue.push("Keyboard");
        // queue.push("Mouse");
        // queue.push("Printer");
        // queue.push("monitor");

        // document.writeln(queue.pop())
        // document.writeln(queue.pop())
        // document.writeln(queue.pop());
        
        // Fifteen one

        // var manufactures=["Apple","Samsung","Motrolla","Nokia","sony","Haier"];

        // document.writeln("<select>");

        // for(var i=0; i < manufactures.length; i++){
        // document.writeln("options " + manufactures[i] + " </options>")
        // }
        // document.writeln("</select>");
   
   
        //    16 Chapters end