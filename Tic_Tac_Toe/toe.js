let cells = document.querySelectorAll(".cell");
let msg = document.getElementById("status");
let turn = "X";
let arr = ["","","","","","","","",""];
let win = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];
cells.forEach((c,i) => {
    c.onclick = function() {
        if(arr[i] != "") return;

        arr[i] = turn;
        c.innerHTML = turn;

        check();

        if(turn == "X") turn = "O";
        else turn = "X";
    }
});
function check() {
    for(let i=0; i<win.length; i++) {
        let a = win[i][0];
        let b = win[i][1];
        let c = win[i][2];

        if(arr[a] != "" && arr[a] == arr[b] && arr[b] == arr[c]) {
            msg.innerHTML = arr[a] + " wins";
            return;
        }
    }
    if(!arr.includes("")) {
        msg.innerHTML = "Draw";
    }
}
function restartGame() {
    arr = ["","","","","","","","",""];
    turn = "X";
    msg.innerHTML = "";
    cells.forEach(c => c.innerHTML = "");
}
