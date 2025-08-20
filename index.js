 function talk(){
var know = {
"Hello": "Hi there    ",
"Who are you" : "Hello, Alice here",
"How are you" : "Good :)",
"What can I do for you" : "Please Give us A Follow & Like.",
"how do I follow you? " : "You can follow us on Instagram",
"Your followers" : "I have my family of 5000 members, i don'thave follower ,have supportive Famiy   ",
"ok" : "Thank You So Much ",
"Your contact details" : "sibongilearathokwane@gmail.com",
"Bye" : "Okay! Will meet soon.."

};
 
var user = document.getElementById('userBox').value;
document.getElementById('chatLog').innerHTML = user + "<br>";
if (user in know) {

document.getElementById('chatLog').innerHTML = know[user] + "<br>";
}
else{
document.getElementById('chatLog').innerHTML = "Sorry,I didn'tunderstand <br>";
}
 }
  