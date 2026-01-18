const isValidEmail = (email) => {
    const re =  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
    return re.test(String(email).toLowerCase());

};


const form = document.querySelector("form");
const thankYou = document.querySelector(".thank-you");
const nameInput = document.querySelector (
    'input[name="name"]'
);
const emailInput = document.querySelector(
'input[name="email"]'

);

const input = [nameInput, emailInput];

let isFormValid = false;

const resetElm= (elm) => {
    elm.classList.remove("invalid");
    elm.nextElementSibling.classList.add("hidden");
};

const invalidateElm = (elm) => {
    elmInput.classList.add("invalid");
    elmInput.nextElementSibling.classList.remove("hidden");

};

const validateInputs = () => {
    isFormValid = true;
    resetElm(nameInput);
    resetElm(emailInput); 

    if (!nameInput.value) {
        isFormValid = false;
        invalidateElm(nameInput);
    }

    if (!isValidEmail(emailInput.value)) {
        isFormValid = false;
        invalidateElm(emailInput);
    }
};

form.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("here");
    validateInputs();
    if (isFormValid) {
        form.remove();
        thankYou.classList.remove("hidden");
    }
});

InputDeviceInfo.forEach((input) => {
    input.addEventListener("input", ()=> {
        validateInputs();
    });
});

