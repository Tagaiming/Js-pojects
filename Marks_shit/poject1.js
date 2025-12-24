

function marks(num) {
  if (num <= 100 && num >= 80) {
    console.log("You got A+");
  }
  else if(num<=79 && num>=70){
    console.log("you got A ")

  }
  else if (num <=59 && num>=50){
    console.log("You got B")

  }
  else if (num <=49 && num>=40){
    console.log("You got C")

  }
  else if (num <=39 && num>=33){
    console.log("You got D")

  }
  else if (num <=32 && num>=0){
    console.log("You Fail the exam\n\t tey again")

  }
  else{
    console.log("Somthink was Worng")
  }
}

marks(101)



