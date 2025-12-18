function calculateSIP() {
    const monthlyinvesment = parseFloat(
        document.getElementById("monthlyinvesment").value
    );

    const raterOfReturn = parseFloat(
        document.getElementById("raterOfReturn").value
    ) / 100;

    const timePeriod = parseFloat(
        document.getElementById("timePeriod").value
    );

    if (isNaN(monthlyinvesment) || isNaN(raterOfReturn) || isNaN(timePeriod)) {
        alert("Please fill in all fields with valid numbers.");
        return;
    }

    const months = timePeriod * 12;
    const monthlyRate = raterOfReturn / 12;

    let futurevalue = 0;

    for (let i = 0; i < months; i++) {
        futurevalue = (futurevalue + monthlyinvesment) * (1 + monthlyRate);
    }

    const totalinvestment = monthlyinvesment * months;
    const totalreturn = futurevalue - totalinvestment;

    displayResult(totalinvestment, totalreturn, futurevalue);
    drawchart(totalinvestment, totalreturn);
}

function displayResult(totalinvestment, totalreturn, futurevalue) {
    const resultDiv = document.getElementById("result");
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `
      <h2>Result</h2>
      <p><strong>Total Investment :</strong>₹${totalinvestment.toFixed(2)}</p>
      <p><strong>Total Returns :</strong>₹${totalreturn.toFixed(2)}</p>
      <p><strong>Future Value :</strong>₹${futurevalue.toFixed(2)}</p>
      `;
}

let sipChart; // global variable for chart update

function drawchart(totalinvestment, totalreturn) {
    const chartCanvas = document.getElementById("sipChart");
    chartCanvas.style.display = "block";

    const ctx = chartCanvas.getContext("2d");

    if (sipChart) {
        sipChart.destroy(); // old chart delete kara
    }

    sipChart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Total Investment", "Total Returns"],
            datasets: [
                {
                    data: [totalinvestment, totalreturn],
                    backgroundColor: ["#007bff", "#28a745"],
                },
            ],
        },
    });
}
