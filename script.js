let nameinput=document.getElementById("name")
let emailinput=document.getElementById("email")
let ageinput=document.getElementById("age")
let buttoninput=document.getElementById("btn")
let errmsg=document.getElementById("err-msg")
let tablebody=document.getElementById("tbl-bdy")
let arruser=[]
let index=0
buttoninput.addEventListener("click",function(){
    errmsg.innerText="";
    if (!nameinput.value|| !emailinput.value || !ageinput.value) {
      errmsg.innerText="all feilds are this are Required."     
    }
    else{
        let userobj={
            name:nameinput.value,
            email:emailinput.value,
            age:ageinput.value
        }
       arruser.push(userobj)
       console.log(arruser)
       for (index; index < arruser.length; index++) {
        let tablerow=document.createElement("tr");

        let username=document.createElement("td");
        username.innerText=arruser[index].name;

        let useremail=document.createElement("td");
         useremail.innerText=arruser[index].email;

         let userage=document.createElement("td");
          userage.innerText=arruser[index].age;

        tablerow.appendChild(username);
        tablerow.appendChild(useremail);
        tablerow.appendChild(userage);
        tablebody.appendChild(tablerow);

        
    
        
       }
    }
    }
)
