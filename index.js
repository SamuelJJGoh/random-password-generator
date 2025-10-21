function generatePassword(){

    const length = document.getElementById("passwordLength").value;
    const includeLowercase = document.getElementById("includeLowercase");
    const includeUppercase = document.getElementById("includeUppercase");
    const includeNumbers = document.getElementById("includeNumbers");
    const includeSymbols = document.getElementById("includeSymbols");

    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolChars = "!@£$%#&*^_+-=/";

    let allowedChars = "";
    let password = "";
    
    allowedChars += includeLowercase.checked ? lowercaseChars : "";
    allowedChars += includeUppercase.checked ? uppercaseChars : "";
    allowedChars += includeNumbers.checked ? numberChars : "";
    allowedChars += includeSymbols.checked ? symbolChars : "";

    if(length <= 0){
        document.getElementById("password").textContent = `(Password length must be at least 1)`;
        return;
    }
    if(allowedChars.length === 0){
        document.getElementById("password").textContent = `(At least 1 set of characters needs to be selected)`;
        return;
    }

    for(let i = 0; i < length; i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];

    }
    document.getElementById("password").textContent = password;
    console.log(`Generated password: ${password}`);
}