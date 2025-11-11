// calcul de moyenne
function calcul() {
    // Get values from inputs
    var phyNote = document.getElementById("phyId").value;
    var infoNote = document.getElementById("infoId").value;
    console.log("Here info note", infoNote);
    var mathNote = document.getElementById("mathId").value;
    console.log("Here math note", mathNote);
    var moy = (phyNote * 3 + mathNote * 2 + infoNote * 4) / 9;
    var mention;
    if (moy >= 0 && moy < 6) {
    mention = "Très faible";
    } else if (moy >= 6 && moy < 10) {
    mention = "Faible";
    } else if (moy >= 10 && moy < 12) {
    mention = "Moyen";
    } else if (moy >= 12 && moy < 15) {
    mention = "Assez Bien";
    } else if (moy >= 15 && moy < 18) {
    mention = "Bien";
    } else if (moy >= 18 && moy <= 20) {
    mention = "Excellent";
    }
    alert("Moyenne : " + moy + "=====> Mention : " + mention);
    }



    // add match function
    function addMatch() {
    var scoreOne = document.getElementById("score1").value;
    console.log("Value scoreOne", scoreOne);

    var scoreTwo = document.getElementById("score2").value;
    console.log("Value scoreTwo", scoreTwo);

    var teamOne = document.getElementById("team1").value;
    console.log("Value teamOne", teamOne);

    var teamTwo = document.getElementById("team2").value;
    console.log("Value teamTwo", teamTwo);
    
   
    //get tab from loalstorage
    var matchesTab = JSON.parse(localStorage.getItem("matches") || "[]");
    console.log("here matches tab", matchesTab);

     // alert(scoreOne + "----" + scoreTwo + "----" + teamOne + "----" +
     var match = { id: maxID(matchesTab), s1: scoreOne, s2: scoreTwo, t1: teamOne, t2: teamTwo};
     console.log("Here match object", match);

    //insert match object into matchtab
    matchesTab.push(match);
    console.log("here matches tab after push", matchesTab);

    //send matchesTab to ls
    localStorage.setItem("matches", JSON.stringify(matchesTab));
    }

    //funcyion returns max id 
    //Tab= [{id:4,.....}, {id:8, ...}, {id:6,...}]
    function maxID (Tab){
        var max;
        if (Tab.length == 0){
            max = 0;
            
        }
        else{
            max = Tab[0].id;
            for(let i=1; i<Tab.length; i++){
                if (Tab[i].id> max){
                    max = Tab[i].id
                }
            }
        }
        return max + 1;

    }



    //funcyion that diplays matches from ls
    function displayMatches() {
        //get all matches from ls
        var matchesTab =  JSON.parse(localStorage.getItem("matches") || "[]");
        console.log("here", matchesTab);
        var content ="";
        //create TR matchesTab.length times
        for(let i = 0; i< matchesTab.length; i++){
            content = content +`
             <tr>
                <td> ${matchesTab[i].id}</td>
                <td>  ${matchesTab[i].s1}</td>
                <td>  ${matchesTab[i].s2}</td>
                <td>  ${matchesTab[i].t1}</td>
                <td>  ${matchesTab[i].t2}</td>
                <td> <button class="btn btn-success" onclick="goToMatchInfo()"> display</button>
                    <button class="btn btn-danger">edit</button>
                    <button class="btn btn-warning" onclick="deleteMatch(${matchesTab[i].id})" > delete </button>
                </td>


            </tr>`

        }
        //innerhtml: sob fi wostou content eli amalna feha la concatenation mtaa le tr mtei
        document.getElementById("tableContent").innerHTML = content;
    }



     
//function that delete match from ls
function deleteMatch(matchId){

  //get matches from ls
  var matchesTab= JSON.parse(localStorage.getItem('matches') || '[]');
  console.log("here ", matchesTab);

  //search object by id  
for( let i = 0; i<matchesTab.length; i++){
    if(matchesTab[i].id == matchId){
        matchesTab.splice(i,1);
        break;
    }

}

//set matches tab to ls
localStorage.setItem('matches', JSON.stringify(matchesTab));
//3awed reflechli page li ena feha automatiquement
location.reload();
}




//function to navigate to match-info 
function goToMatchInfo(id){
    //nkhabiw id fi valeur selectmatch fl ls bsh ki nmshy men page l page I save the infos njm nestamlhom
    localStorage.setItem('selectmatch',id);
    location.replace("match-info.html")

}



function displayMatchInfo(){
    //get selected match id from ls
    var matchesId = localstorage.getItem("selectdMatch");
    //get matchestab from ls
    var matchesTab = JSON.parse(localStorage.getItem("matches") || "[]");
   var foundMatch; 

   //search match by id
    for (let i=0 ; i <matchesTab.length ; i++){
        if (matchesTab[i].id == matchesId){
            foundMatch = matchesTab[i];
            break;
        }
    }
    document.getElementById("s1").innerHTML = foundMatch.scoreOne;
    document.getElementById("s2").innerHTML = foundMatch.scoreTwo;

}







// function addPlayer() {
//     var name = document.getElementById("name").value;
//     console.log("Value name", name);

//     var position = document.getElementById("position").value;
//     console.log("Value position", position);

//     var age = document.getElementById("age").value;
//     console.log("Value age", age);

//     var number = document.getElementById("number").value;
//     console.log("Value number", number);
     

// }
//  //get tab from loalstorage
//  var playersTab = JSON.parse(localStorage.getItem("players") || "[]");
//  console.log("here players tab", playersTab);
//  //insert player object into playersTab
//  playersTab.push(player);
//  console.log("here players tab after push", playersTab);

//   //send playersTab to ls
//   localStorage.setItem("players", JSON.stringify(playersTab));

