function generateResume() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let address = document.getElementById("address").value.trim();
    let education = document.getElementById("education").value.trim();
    let skills = document.getElementById("skills").value.trim();
    let experience = document.getElementById("experience").value.trim();
    if (name === "" ||email === "" ||phone === "" ||address === "" ||education === "" ||skills === "" ||experience === "") 
        {
            alert("Please fill all the fields.");
            return;
    }
    document.getElementById("resume").innerHTML = 
        "<h2>"+ name +"</h2>"+
        "<p><b>Email:</b>"+email+"</p>"+
        "<p><b>Phone:</b>" +phone+"</p>"+
        "<p><b>Address:</b>"+address+"</p>"+
        "<hr>"+"<h3>Education</h3>"+"<p>"+education+"</p>"+
        "<h3>Skills</h3>"+"<p>"+skills+"</p>"+
        "<h3>Experience</h3>"+"<p>"+experience+"</p>";
}
function downloadPDF() {
    let resume = document.getElementById("resume");
    if (
        resume.innerText.trim() === "" ||
        resume.innerText.includes("Your Resume Will Appear Here")
    ) {
        alert("Please generate your resume first.");
        return;
    }
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let education = document.getElementById("education").value;
    let skills = document.getElementById("skills").value;
    let experience = document.getElementById("experience").value;
    pdf.setFontSize(22);
    pdf.setFont("helvetica", "bold");
    pdf.text(name, 20, 25);
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "normal");
    pdf.text("Email: " + email, 20, 40);
    pdf.text("Phone: " + phone, 20, 48);
    pdf.text("Address: " + address, 20, 56);
    pdf.line(20, 65, 190, 65);
    pdf.setFontSize(16);
    pdf.setFont("helvetica", "bold");
    pdf.text("Education", 20, 80);
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "normal");
    let educationLines = pdf.splitTextToSize(
        education,
        170
    );
    pdf.text(
        educationLines,
        20,
        90
    );
    let skillsY = 100 + 
        (educationLines.length * 7);
    pdf.setFontSize(16);
    pdf.setFont("helvetica", "bold");
    pdf.text(
        "Skills",
        20,
        skillsY
    );
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "normal");
    let skillsLines = pdf.splitTextToSize(
        skills,
        170
    );
    pdf.text(
        skillsLines,
        20,
        skillsY + 10
    );
    let experienceY = skillsY + 20 +
        (skillsLines.length * 7);
    pdf.setFontSize(16);
    pdf.setFont("helvetica", "bold");
    pdf.text(
        "Experience",
        20,
        experienceY
    );
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "normal");
    let experienceLines = pdf.splitTextToSize(
        experience,
        170
    );
    pdf.text(
        experienceLines,
        20,
        experienceY + 10
    );
    pdf.save(
        name + "_Resume.pdf"
    );
}