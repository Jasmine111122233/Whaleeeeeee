//this is comment

// console.log("this file is linked!")

// let city = "london"
// console.log(city)

// let attendance = false
// console.log(attendance)

// let oranges = 10
// console.log(oranges)

// orange= oranges+10
// console.log(oranges)

// let rotten =7
// oranges = oranges-rotten
// console.log(oranges)

// oranges = oranges*100
// console.log(oranges)

// let people =28
// oranges=oranges/people
// console.log(oranges)
// function addOranges(){
//     oranges= oranges + 1
//     console.log(oranges)
// }

// addOranges()
// addOranges()
// addOranges()

// function add(num1, num2){
//     let boop= num1+ num2
//     console. log (boop)
// }

// add(3,7)
// add(10,36)

// let test =city + oranges
// console.log(test)

// function addThree(num1, num2, num3){
//     let boop= num1+ num2+ num3
//     console. log (boop)
// }
// addThree(1,2,3)

// function sub(num1, num2){
//     let boop= num1 - num2
//     console. log (boop)
// }
// sub(5, 5)

// function mult(num1){
//     let boop = num1 *num1
//     console. log (boop)
// }
// mult(3,3)

// function divides(num1, num2){
//     let boop= num1/ num2
//     console. log (boop)
// }
// divides(9,3)


// $(".sweet").css("color","green")
// $(".sweet").css("backgroung","red")

// $("body").css("backgroung","red")

function changeText(){
    $(".sweet").css("color","green")
    $(".sweet").css("background","red")

}

$(".sweet").click(changeText)


function changeTitle(){
    $(".h1").css("color","red")

}

$(".h1").click(changeTitle)

function showDialog(){
    $(".help-dialog").toggleClass("show")
}

$(".help-button").click(showDialog)



$(".main-img").hover(enterImage,exitImage)
function enterImage(){
    $(".main-img").css("transform","translate(-50%,-50%) rotate(360deg)") 
}
function exitImage(){
    $(".main-img").css("transform","translate(-50%,-50%) rotate(0deg)") 
}

function flyAway(){
    let randomX = Math. random() * 800
    let randomY = Math. random() * 800

    $(".whale").css("top",randomX + "px")
    $(".whale").css("left",randomY + "px")
}
$(".whale").mouseenter(flyAway)

function keyPressed(event){
    $(".whale").css("width","400px")
   
    if(event.key=="s"){
     $(".whale").css("filter","saturate(10000000%)")
    }

    if(event.key=="b"){
        $(".whale").css("filter","blur(10px)")
    
    }
  



}
$(window).keypress(keyPressed)


function flyAway(){
    let randomX = Math. random() * 800
    let randomY = Math. random() * 800

    $(".whale1").css("top",randomX + "px")
    $(".whale1").css("left",randomY + "px")
}


function flyAway(){
    let randomX = Math. random() * 800
    let randomY = Math. random() * 800

    $(".whale2").css("top",randomX + "px")
    $(".whale2").css("left",randomY + "px")
}

function flyAway(){
    let randomX = Math. random() * 800
    let randomY = Math. random() * 800

    $(".whale3").css("top",randomX + "px")
    $(".whale3").css("left",randomY + "px")
}

function flyAway(){
    let randomX = Math. random() * 800
    let randomY = Math. random() * 800

    $(".whale4").css("top",randomX + "px")
    $(".whale4").css("left",randomY + "px")
}


function flyAway(){
    let randomX = Math. random() * 800
    let randomY = Math. random() * 800

    $(".whale5").css("top",randomX + "px")
    $(".whale5").css("left",randomY + "px")
}