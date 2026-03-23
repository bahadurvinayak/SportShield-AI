function predict() {
    let age = document.getElementById("age").value;
    let hours = document.getElementById("hours").value;
    let fatigue = document.getElementById("fatigue").value;
    let injury = document.getElementById("injury").value;

    let riskScore = (fatigue * 2) + (injury * 3) + (hours / 2);

    let resultText = "";
    let className = "";

    if (riskScore < 10) {
        resultText = "Low Injury Risk ✅";
        className = "low";
    } else if (riskScore < 20) {
        resultText = "Medium Injury Risk ⚠️";
        className = "medium";
    } else {
        resultText = "High Injury Risk 🚨";
        className = "high";
    }

    let resultDiv = document.getElementById("result");
    resultDiv.innerHTML = resultText;
    resultDiv.className = "result " + className;
}