let quiz = document.querySelector(".quizCon")
let counter = document.querySelector(".counter")
let game = document.querySelector(".gameCon")
let resaultCon = document.querySelector(".resaultCon")

let dropDown = document.querySelector(".dropDown span")
let imgCon = document.querySelector(".imgCon")
let prImgs = document.querySelectorAll(".imgCon img")
let profile = document.querySelector(".prophile img")
let userName = document.querySelector(".name")
let userNameInput = document.getElementById("username")
let userGameCount = document.getElementById("count")

let nameInput = userNameInput;
let nameError = nameInput.parentElement.querySelector(".errorMessage");
let countInput = userGameCount;
let countError = countInput.parentElement.querySelector(".errorMessage");

let userDataInput = document.querySelectorAll(".userDate input");
let userDataButton = document.querySelector(".userDate button");


let gameCount = 0;

let gameStart = false

let point = 0

let gameBAse = () => {
    let option = document.querySelectorAll(".option p")
    let userPoint = document.querySelector(".userPoint p")
    let flag = document.querySelector(".flag img")



    fetch("https://restcountries.com/v3.1/all?fields=name,flags")
        .then(res => res.json())
        .then(data => {
            let country = data[Math.floor(Math.random() * data.length)]
            flag.src = country.flags.svg
            let countryNames = []
            // dogru cavab correct deyisenine menimsedilib 
            let correct = country.name.common

            countryNames.push(country.name.common)
            console.log(country.name.common);

            let forLoop = 3
            for (let i = 0; i < forLoop; i++) {
                let countryFake = data[Math.floor(Math.random() * data.length)].name.common
                countryNames.push(countryFake)
            }


            for (let i = countryNames.length - 1; i > 0; i--) {
                let randomNumber = Math.floor(Math.random() * (i + 1));
                [countryNames[i], countryNames[randomNumber]] = [countryNames[randomNumber], countryNames[i]]

            }
            console.log(countryNames)
            option.forEach((item, index) => {
                item.textContent = countryNames[index]
                item.onclick = () => {
                    if (item.textContent === correct) point++
                    userPoint.textContent = point

                    gameCount--
                    if (gameCount >= 0) {
                        gameBAse()
                    } else {
                        game.style.display = "none"
                        resaultCon.style.display = "flex"

                        document.querySelector(".resaultName").textContent = nameInput.value

                        document.querySelector(".resaultHeader img").src = userData
                        if (userData === "") {

                            document.querySelector(".resaultHeader img").src = src + "user.png"
                        }

                        document.querySelector(".questionCount span").textContent = +countInput.value
                        document.querySelector(".trueQuestionCount span").textContent = point
                        document.querySelector(".falseQuestionCount span").textContent = +countInput.value - point
                        let backPage = document.querySelector(".back")
                        backPage.addEventListener("click", () => {
                            quiz.style.display = "block"
                            resaultCon.style.display = "none"
                            dropDown.textContent = 'Avatarı dəyiş.'
                        })
                        point = 0
                        userPoint.textContent = point

                    }
                }
            })



        })
        .catch(err => {
            console.log("Erro :", err)
        })
}


dropDown.addEventListener("click", (el) => {
    if (imgCon.style.display === "none") imgCon.style.display = "flex";
    else imgCon.style.display = "none";
})

let src = "./static/img/";
let userData = "";

prImgs.forEach(item => {
    item.addEventListener("click", () => {
        let itemSrc = item.src;
        let imgSrc = itemSrc.split("/").pop();
        profile.src = src + imgSrc;
        userData = src + imgSrc
        console.log("Seçilmiş şəkil:", userData);
        imgCon.style.display = "none"
    });
});

userDataButton.addEventListener("click", (e) => {
    let valid = true
    userDataInput.forEach(item => {

        if (nameInput.value.trim() === "") {
            nameInput.style.border = "solid 2px var(--red-bright)";
            nameInput.style.padding = "10px";
            nameError.style.display = "flex";
            valid = false;
        } else {
            nameError.style.display = "none";
            nameInput.style.border = "";
            nameInput.style.padding = "";
            userName.textContent = nameInput.value;
        }


        // if (){
        //     const error2 = document.getElementById("error2")
        //     error2.textContent = "1-250 arası ədəd daxil edin!"            
        // }
        // console.log(typeof deyer);
        // console.log(deyer);
        // console.log("salam")

        if (countInput.value.trim() === "" || isNaN(countInput.value) || countInput.value.trim()[0] === "-" || countInput.value.trim() === "0" || +countInput.value.trim() > 255) {
            countInput.style.border = "solid 2px var(--red-bright)";
            countInput.style.padding = "10px";
            countError.style.display = "flex";
            valid = false;


            if (isNaN(countInput.value)) {
                const error2 = document.getElementById("error2")
                error2.textContent = "1-250 arası ədəd daxil edin!"
            }
        } else {
            countError.style.display = "none";
            countInput.style.border = "";
            countInput.style.padding = "";
        }

    });
    if (valid) {
        quiz.style.display = "none";
        counter.style.display = "flex";


        gameCount = +countInput.value - 1;
        gameStart = true

        let counterSpan = document.querySelector(".counterScreen");
        let timeStart = 3;
        counterSpan.textContent = timeStart; // ilk göstəriş
        const timer = setInterval(() => {
            timeStart--;
            if (timeStart > 0) {
                counterSpan.textContent = timeStart;
            } else {
                clearInterval(timer);
                counter.style.display = "none";
                game.style.display = "flex";
                gameBAse();
            }
        }, 1000);
    }
});

