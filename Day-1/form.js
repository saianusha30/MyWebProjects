document.getElementById("regForm").addEventListener("submit",function(e) {
    e.preventDefault();

    let name=document.getElementById("name").value;

    if(name == ""){
        document.getElementById("msg").innerHTML="Name is required";
    } else {
        document.getElementById("msg").innerHTML="Registration Successful";
    }
});