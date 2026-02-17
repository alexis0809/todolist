//get value that was submitted
document.getElementById("submit").addEventListener("click", function () {
  let item = document.getElementById("value").value;
  console.log(item);
  let p2 = document.createElement("p");

  document.appendChild(p2);
});

//add the value to html so we can see it
//document.getElementById("list").appendChild(item);
//appendChild(html tag in this part of the code)
