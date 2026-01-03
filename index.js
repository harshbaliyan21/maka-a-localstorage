function Addexpense() {

	  const choseexpense = document.getElementById("choseexpense").value;
	  const chosediscreption = document.getElementById("chosediscreption").value;
	  const chosecatagory = document.getElementById("chosecatagory").value;

	  const ul=document.getElementById("expenseList");	

	  const li=document.createElement("li");
	  li.innerHTML=`${choseexpense} - ${chosediscreption} : ${chosecatagory}`; 

	  const deleteBtn=document.createElement("button");
	  deleteBtn.innerText="Delete";

	  const editBtn=document.createElement("button");
	  editBtn.innerText="Edit";

	  ul.appendChild(li);
	  li.appendChild(deleteBtn);
	  li.appendChild(editBtn);

	  deleteBtn.onclick=()=>{
	    ul.removeChild(li);
	  }
	  
	 editBtn.addEventListener("click",editbotton);
	  
	 
function editbotton(){
	   document.getElementById("choseexpense").value=choseexpense;
	    document.getElementById("chosediscreption").value=chosediscreption;
	    document.getElementById("chosecatagory").value=chosecatagory;
	    ul.removeChild(li);
}

document.getElementById("choseexpense").value=""; 
document.getElementById("chosediscreption").value="";
document.getElementById("chosecatagory").value="";
}