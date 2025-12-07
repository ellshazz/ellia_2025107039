const ctx = document.getElementById("pointerChart");

// Updated values: only Sem 1 - 4
let labels = ["Sem 1", "Sem 2", "Sem 3", "Sem 4"];
let gpa =    [3.40, 3.55, 3.60, 3.80];
let cgpa =   [3.40, 3.48, 3.52, 3.67];

let chart = new Chart(ctx, {
    type: "line",
    data: {
        labels: labels,
        datasets: [
            {
                label: "GPA",
                data: gpa,
                borderColor: "#058CD7",
                backgroundColor: "rgba(5, 140, 215, 0.2)",
                borderWidth: 3,
                tension: 0.4
            },
            {
                label: "CGPA",
                data: cgpa,
                borderColor: "#FB7DA8",
                backgroundColor: "rgba(251, 125, 168, 0.2)",
                borderWidth: 3,
                tension: 0.4
            }
        ]
    },
    options: {
        responsive: true,
        plugins: { legend: { position: "top" }},
        scales: {
            y: { suggestedMin: 2.5, suggestedMax: 4.0 }
        }
    }
});

document.getElementById("semesterSelect").addEventListener("change", function () {
    let val = this.value;

    let newLabels, newGPA, newCGPA;

    if (val === "1-2") {
        newLabels = labels.slice(0, 2);
        newGPA = gpa.slice(0, 2);
        newCGPA = cgpa.slice(0, 2);
    }
    else if (val === "3-4") {
        newLabels = labels.slice(2, 4);
        newGPA = gpa.slice(2, 4);
        newCGPA = cgpa.slice(2, 4);
    }
    else if (val === "latest") {
        newLabels = ["Sem 4"];
        newGPA = [gpa[3]];
        newCGPA = [cgpa[3]];
    }
    else {
        newLabels = labels;
        newGPA = gpa;
        newCGPA = cgpa;
    }

    chart.data.labels = newLabels;
    chart.data.datasets[0].data = newGPA;
    chart.data.datasets[1].data = newCGPA;
    chart.update();
});
