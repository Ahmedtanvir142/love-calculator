window.onload = function () {
  let button = document.getElementById("calculate");
  button.addEventListener("click", calculateLove);
};
function calculateLove() {
  let yourName = document.getElementById("yourName").value;
  let yourCrushName = document.getElementById("yourCrushName").value;

  // math.random implementation

  if (yourName != "" && yourCrushName != "") {
    let percentage = Math.floor(Math.random() * 101);

    //get the result to the index file
    document.getElementById("resultMessage").innerText =
      yourName + " and " + yourCrushName + " has this much percentage of love:";
    document.getElementById("resultPercentage").innerText =
      percentage.toString() + "%";
  }
}
