function updateStats(text){

    document.getElementById("chars").textContent = text.length;

    let words = text.trim()==="" ? 0 : text.trim().split(/\s+/).length;
    document.getElementById("words").textContent = words;

    let lines = text==="" ? 0 : text.split(/\n/).length;
    document.getElementById("lines").textContent = lines;
}

function setOutput(text){
    document.getElementById("output").value = text;
    updateStats(text);
}

function getInput(){
    return document.getElementById("input").value;
}

function toUpper(){
    setOutput(getInput().toUpperCase());
}

function toLower(){
    setOutput(getInput().toLowerCase());
}

function toTitle(){
    let t = getInput().toLowerCase().replace(/\b\w/g,function(c){
        return c.toUpperCase();
    });
    setOutput(t);
}

function toSentence(){

    let t = getInput().toLowerCase();

    t = t.replace(/(^\s*[a-z])|([.!?]\s*[a-z])/g,function(c){
        return c.toUpperCase();
    });

    setOutput(t);
}

function copyText(){

    let out=document.getElementById("output");

    out.select();

    document.execCommand("copy");

    alert("Hasil berhasil disalin");
}

function clearText(){

    document.getElementById("input").value="";

    document.getElementById("output").value="";

    updateStats("");
}

document.getElementById("input").addEventListener("input",function(){

    updateStats(this.value);

});

updateStats("");