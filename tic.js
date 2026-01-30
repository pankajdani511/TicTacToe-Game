let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; // true = O turn, false = X turn

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];


const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
    msg.innerText = "";
};


boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }

        box.disabled = true;
        checkWinner();
    });
});

//Disable all boxes
const disableBoxes = () => {
    boxes.forEach(box => box.disabled = true);
};

//Enable & clear all boxes 
const enableBoxes = () => {
    boxes.forEach(box => {
        box.disabled = false;
        box.innerText = "";
        box.style.backgroundColor = "";
        box.style.color = "";
    });
};

// Show winner
const showWinner = (winner, pattern) => {
    msg.innerText = `🎉 Congratulations, Winner is ${winner} 🎉`;
    msgContainer.classList.remove("hide");

    pattern.forEach(index => {
        boxes[index].style.backgroundColor = "#4CAF50";
        boxes[index].style.color = "white";
    });

    disableBoxes();
};

//check winner 
const checkWinner = () => {
    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;
        let v1 = boxes[a].innerText;
        let v2 = boxes[b].innerText;
        let v3 = boxes[c].innerText;

        if (v1 && v1 === v2 && v2 === v3) {
            showWinner(v1, pattern);
            return;
        }
    }

    //draw check
    let filledCount = 0;
    boxes.forEach(box => {
        if (box.innerText !== "") filledCount++;
    });

    if (filledCount === 9) {
        msg.innerText = "😮 It's a Draw!";
        msgContainer.classList.remove("hide");
        disableBoxes();
    }
};


newGameBtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);
