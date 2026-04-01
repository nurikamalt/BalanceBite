let answers = [];

const userProfile = {
    name: "",
    selectedPlan: "",
    discount: 0,
    totalScore: 0,
    theme: "light",
    
    applyDiscount: function(price) {
    let finalPrice = price - (price * this.discount / 100);
    return finalPrice;
},
    
    saveQuizResult: function(score, discount) {
        this.totalScore = score;
        this.discount = discount;
        console.log("Quiz result saved:", this);
    }
};

function calculateDiscount() {
    let q1 = Number(document.getElementById("q1").value);
    let q2 = Number(document.getElementById("q2").value);
    let q3 = Number(document.getElementById("q3").value);
    let q4 = Number(document.getElementById("q4").value);
    let q5 = Number(document.getElementById("q5").value);
    
    answers = [q1, q2, q3, q4, q5];
    
    let total = 0;
    let i = 0;
    
    while (i < answers.length) {
        if (answers[i] === 0) {
            i++;
            continue;
        }
        
        total += answers[i];
        i++;
    }
    
    let discount = 0;
    
    if (total <= 25) {
        discount = 5;
    } else if (total <= 35) {
        discount = 10;
    } else {
        discount = 15;
    }
    
    userProfile.saveQuizResult(total, discount);
    
    let box = document.getElementById("resultBox");
    let text = document.getElementById("resultText");
    
    box.style.display = "block";
    text.innerHTML = "Your total score: " + total + "<br>" +
        "Your discount: " + discount + "% 🎉";
}

function demonstrateDOMCollectionMethods() {
    let allButtons = document.getElementsByTagName("button");
    console.log("Total buttons: " + allButtons.length);
    
    let mealCards = document.getElementsByClassName("meal-card");
    console.log("Meal cards found: " + mealCards.length);
    
    let orderButtons = document.querySelectorAll(".order-button, .pricing-button, #submit-quiz");
    console.log("Order buttons found: " + orderButtons.length);


    console.log("Total buttons: " + allButtons.length);
    console.log("Meal cards: " + mealCards.length);
    console.log("Order buttons: " + orderButtons.length);
}

function addDiscountNotification() {
    let existingNotification = document.getElementById("discount-notification");
    if (existingNotification) {
        return;
    }
    
    let notification = document.createElement("div");
    notification.id = "discount-notification";
    
    notification.innerHTML = " Get up to 15% discount by taking our quiz! ";
    
    notification.style.cssText = `
        background: #4CAF50;
        color: white;
        padding: 12px;
        text-align: center;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        z-index: 9999;
        font-weight: bold;
        font-size: 14px;
        box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    `;
    
    let closeBtn = document.createElement("button");
    closeBtn.innerHTML = "✖ Close";
    closeBtn.style.cssText = `
        margin-left: 20px;
        background: rgba(255,255,255,0.3);
        border: none;
        padding: 4px 12px;
        border-radius: 20px;
        color: white;
        cursor: pointer;
        font-size: 12px;
    `;
    
    closeBtn.onclick = function(event) {
        event.stopPropagation();
        notification.remove();
    };
    
    notification.appendChild(closeBtn);
    document.body.insertBefore(notification, document.body.firstChild);
    
    setTimeout(function() {
        if (document.getElementById("discount-notification")) {
            notification.remove();
        }
    }, 10000);
}

function highlightMealCards() {
    window.location.href = "#menu";
}


function validateFormWithWhile() {
    let inputs = document.getElementsByTagName("input");
    let i = 0;
    let isValid = true;
    let emptyFields = [];
    
    while (i < inputs.length) {
        if (inputs[i].type === "text" && inputs[i].value.trim() === "") {
            isValid = false;
            emptyFields.push(inputs[i].placeholder || "field " + (i+1));
            inputs[i].style.borderColor = "red";
        } else if (inputs[i].type === "text") {
            inputs[i].style.borderColor = "#ccc";
        }
        i++;
    }
    
    if (!isValid) {
        alert("Please fill in: " + emptyFields.join(", "));
    }
    
    return isValid;

    console.log("Validation checked");
}

function getDayMessage() {
    let today = new Date().getDay();
    
    switch(today) {
        case 0:
            return "Sunday - perfect day to plan your meals!";
        case 1:
            return "Monday - start your healthy week!";
        case 5:
            return "Friday - weekend is coming!";
        case 6:
            return "Saturday - treat yourself!";
        default:
            return "Great day for BalanceBite!";
    }
}


function toggleTheme() {
    document.body.classList.toggle("dark-theme");
    document.body.classList.toggle("light-theme");
    
    if (document.body.classList.contains("dark-theme")) {
        userProfile.theme = "dark";
    } else {
        userProfile.theme = "light";
    }
}

function w3_open() {
    let sidebar = document.getElementById("mySidebar");
    if (sidebar.style.display === "block") {
        sidebar.style.display = "none";
    } else {
        sidebar.style.display = "block";
    }
}

function w3_close() {
    document.getElementById("mySidebar").style.display = "none";
}

function onClick(element) {
    document.getElementById("img01").src = element.src;
    document.getElementById("modal01").style.display = "block";
    document.getElementById("caption").innerHTML = element.alt;
}


document.addEventListener("DOMContentLoaded", function() {
    let quizBtn = document.getElementById("submit-quiz");
    if (quizBtn) {
        quizBtn.addEventListener("click", calculateDiscount);
    }
    
    let themeBtn = document.getElementById("theme-toggle-main");
    if (themeBtn) {
        themeBtn.addEventListener("click", toggleTheme);
    }
    
    document.body.classList.add("light-theme");
    
    demonstrateDOMCollectionMethods();
    
    addDiscountNotification();
    
    let highlightBtn = document.createElement("button");
    highlightBtn.textContent = "Meal Cards";
    highlightBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 1000;
        background: #4CAF50;
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 25px;
        cursor: pointer;
        font-size: 14px;
        box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    `;
    
    highlightBtn.onclick = function() {
        highlightMealCards();
    };
    
    document.body.appendChild(highlightBtn);
    
    let submitForm = document.querySelector(".submit-button");
    if (submitForm) {
        submitForm.addEventListener("click", function(e) {
            if (!validateFormWithWhile()) {
                e.preventDefault();
            }
        });
    }
    
    console.log(getDayMessage());
    
    console.log("User profile object created:", userProfile);
});