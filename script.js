const num1 = 5;
const num2 = 10;
const num3 = 25;
const num4 = 29;
const num5 = 44;

CheckNumberIsOddOrEven(num1);
CheckNumberIsOddOrEven(num2);
CheckNumberIsOddOrEven(num3);
CheckNumberIsOddOrEven(num4);
CheckNumberIsOddOrEven(num5);

function CheckNumberIsOddOrEven(num){
    if(num % 2 != 0){
        console.log("The number", num, "is odd.");
    }
    else{
        console.log("The number", num, "is even.");
    }
}
