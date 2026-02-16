let form=document.querySelector("form");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    let fullName=document.querySelector(".fullname").value;
    let mail=document.querySelector(".mail");
    let pass=document.querySelector(".pass").value;
    let conpass=document.querySelector(".confirmpass").value;
    if(fullName==="")
    {
        alert("Please enter your name.");
    }
    if(pass!==conpass)
    {
        alert("Your password does not match..")
    }
    else
    {
        alert("Congratulation! Your account has successfully created.")
    }
    form.reset();
});