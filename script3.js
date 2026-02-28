//BUTTONS
function clearInput() {
    document.getElementById("inputText").value = "";
}
function clearOutput() {
    document.getElementById("output").innerHTML = "";
}

// simpleAlert
function simpleAlert() {
    alert("I am Alert.")
}

//printMyName
function printMyName() {
    document.getElementById("output").innerHTML = "";

    let myName = document.getElementById("inputText").value;

    if (myName === "") {
        alert("Enter your name")
        return;
    }
    document.getElementById("output").innerHTML = `welcome <span style=color:green; font-size: 300px;>"${myName}"</span>`
}

//PrintAllCities
let city0 = "Faifalabad"
let city1 = "Lahore"
let city2 = "Karachi"
let city3 = "Islamabad"
let city4 = "Burewala"
let city5 = "Sheikhupura"
let city6 = "Kashmir"
let cities = [city0, city1, city2, city3, city4, city5, city6]

function PrintAllCities() {
    document.getElementById("output").innerHTML = "";

    for (i = 0; i < cities.length; i++) {
        let num = i + 1;
        document.getElementById("output").innerHTML += '(' + num + ').' + cities[i] + "<br>";
    }
}

//addCity

function addCity() {
    document.getElementById("output").innerHTML = "";
    let city = document.getElementById("inputText").value;

    if (city === "") {
        alert("Enter City name")
        return;
    }

    cities.push(city);
    document.getElementById("output").innerHTML = `<span style=color:green; font-size:20px;>${city}</span> Added Successfully`
}

//generateTable
function generateTable() {
    document.getElementById("output").innerHTML = "";

    let num = document.getElementById("inputText").value;

    if (num === "") {
        alert("Enter Table number")
        return;
    }
    for (i = 1; i < 11; i++) {
        let table = i * num;
        document.getElementById("output").innerHTML += num + ' x ' + i + ' = ' + table + "<br>"
    }
}