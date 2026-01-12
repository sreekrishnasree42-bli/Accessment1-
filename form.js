let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("number").value;


    if(username.trim()===""){
        alert("username cannot be blank");
        return false;
    }

    if(email.trim()===""){
        alert("email cannot be blank");
        return false;
    }

    if(phone.trim()===""){
        alert("number cannot be blank");
        return false;
    }

    alert("Form submitted successfully");