let sgpaValue = 0;
let cgpaValue = 0;

/* ---------- SGPA (Subject-wise) ---------- */
function generateSubjects() {
    let n = document.getElementById("subjects").value;
    let div = document.getElementById("subjectsDiv");
    div.innerHTML = "";

    for (let i = 1; i <= n; i++) {
        div.innerHTML += `
            <div class="subject-row">
                <input type="number" id="g${i}" placeholder="Grade Point - Subject ${i}">
                <input type="number" id="c${i}" placeholder="Credits - Subject ${i}">
            </div>
        `;
    }
}

function calculateSGPA() {
    let n = document.getElementById("subjects").value;
    let totalCredits = 0;
    let totalPoints = 0;

    for (let i = 1; i <= n; i++) {
        let g = parseFloat(document.getElementById(`g${i}`).value);
        let c = parseFloat(document.getElementById(`c${i}`).value);

        totalPoints += g * c;
        totalCredits += c;
    }

    sgpaValue = totalPoints / totalCredits;
    alert("Subject-wise SGPA calculated: " + sgpaValue.toFixed(3));
}

/* ---------- CGPA (Semester-wise) ---------- */
function generateSemesters() {
    let n = document.getElementById("semesters").value;
    let div = document.getElementById("semestersDiv");
    div.innerHTML = "";

    for (let i = 1; i <= n; i++) {
        div.innerHTML += `
            <input type="number" id="s${i}" placeholder="SGPA of Semester ${i}">
        `;
    }
}

function calculateCGPA() {
    let n = document.getElementById("semesters").value;
    let totalSGPA = 0;
    let lastSemesterSGPA = 0;

    for (let i = 1; i <= n; i++) {
        let val = parseFloat(document.getElementById(`s${i}`).value);
        totalSGPA += val;
        lastSemesterSGPA = val;   // ✅ latest SGPA
    }

    cgpaValue = totalSGPA / n;
    sgpaValue = lastSemesterSGPA; // ✅ sync SGPA correctly

    showFinalResult();
}

/* ---------- FINAL OUTPUT ---------- */
function showFinalResult() {
    document.getElementById("finalOutput").style.display = "block";

    document.getElementById("oCollege").innerText =
        document.getElementById("college").value;

    document.getElementById("oStudent").innerText =
        document.getElementById("student").value;

    document.getElementById("oReg").innerText =
        document.getElementById("regno").value;

    document.getElementById("oSem").innerText =
        document.getElementById("semesters").value;

    document.getElementById("oSGPA").innerText =
        sgpaValue.toFixed(2);

    document.getElementById("oCGPA").innerText =
        cgpaValue.toFixed(2);
}
