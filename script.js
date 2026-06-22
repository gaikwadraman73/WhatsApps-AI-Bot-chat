// bot sathi dictioaryahe ani user kay bolel ani reply kay deil
const botData = [
    { key: "hi", reply: "Hello! How are you?" },
    { key: "hello", reply: "Hello! How are you?" },
    { key: "hey", reply: "Hello! How are you?" },
    {key: "heyBot" , reply: "I am Find , Who are you...?"},

    { key: "raman", reply:"Raman Gaikwad is a B.Tech graduate." },
    { key: "raman gaikwad", reply: "Raman Gaikwad is a B.Tech graduate. in Dr Dy Patil College of Engineering" },

    {key: "love you bot", reply:"love you too soo much"},

    {key:"guides" , reply:"Mr.Sandesh Gholve Sir"},

    {key:"madeby" , reply:"Raman Sopan Gaikwad"}

];


//SEND FUNCTION  
function send()  // user message geil ani bot la pathval tyassathi seaction ahe ha
{

    let input = document.getElementById("input"); //ip get krto
    let msg = input.value;  // input box madhun text geto ha

    if (msg === "") return; //jrr empty asel tr stop hoil null

    addMessage("You: " + msg, "user");  //chat box madhe user message deto

    let reply = getReply(msg.toLowerCase());  // bot kdun reply genyasathi

    setTimeout(() =>
    {
        addMessage("AI: " + reply, "bot");
    }, 500);   //0.5 sec delay -real chat feel

    speak(reply);

    input.value = "";  //ip clear
}


//  3. MESSAGE ADD
function addMessage(text, type) // chatbox madhe new msg add krto
{

    let chat = document.getElementById("chatBox");

    let div = document.createElement("div");  //navin box tyar krto ha

    div.classList.add("msg", type); //user message kivha bot message  style deto ha

    div.innerText = text;

    chat.appendChild(div);  //chat madhe add hoto

    chat.scrollTop = chat.scrollHeight;  // automatically scroll honyasathi use kel ahe
}


//  4. BOT LOGIC (AUTO SEARCH)
function getReply(msg)   // user msg match krto
{

    for (let i = 0; i < botData.length; i++)
         {

        if (msg.includes(botData[i].key)) //jrr msg madhe keyword asel trch reply return
        {
            return botData[i].reply;
        }
    }

    return "Sorry I don't understand ...";
}


//  5. VOICE OUTPUT
function speak(text) 
{

    let speech = new SpeechSynthesisUtterance(text);

    speech.lang = "mar-IND";

    window.speechSynthesis.speak(speech);
}

function speak(text) {
    let speech = new SpeechSynthesisUtterance(text);
    speech.lang = "mr-IN";
    window.speechSynthesis.speak(speech);
}

speak("नमस्कार, माझे नाव रमण आहे.");