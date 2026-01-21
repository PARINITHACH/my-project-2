

$(document).ready(function () {

  console.log("✅ script.js loaded successfully");

  // Button hover animation
  $(".btn").hover(
    function () { $(this).css("background-color", "#2ecc71"); },
    function () { $(this).css("background-color", "#3498db"); }
  );

  // ======================
  // 🔐 Student Login Logic (Numeric Roll Number)
  // ======================
  $("#loginForm").on("submit", function (e) {
    e.preventDefault();

    const roll = $("#rollnumber").val().trim();
    const password = $("#password").val().trim();

    // Empty check
    if (roll === "" || password === "") {
      alert("⚠️ Please enter both Roll Number and Password!");
      return;
    }

    // ✅ Numeric roll number validation (6–12 digits)
    const rollPattern = /^[0-9]{6,12}$/;
    if (!rollPattern.test(roll)) {
      alert("❌ Invalid Roll Number Format! Example: 245123737063");
      return;
    }

    // ✅ Roll number must match password
    if (roll === password) {
      alert("✅ Login Successful!");
      sessionStorage.setItem("loggedInUser", roll);
      window.location.href = "feedback.html";
    } else {
      alert("❌ Incorrect Password! (Hint: use your Roll Number as password)");
    }
  });
});
// ======================
  // 🧾 Feedback Form Logic
  // ======================
  $("#feedbackForm").on("submit", function (e) {
    e.preventDefault();

    const name = $("#name").val().trim();
    const course = $("#course").val().trim();
    const faculty = $("#faculty").val();
    const rating = $("#rating").val();
    const comments = $("#comments").val().trim();

    if (name === "" || course === "" || faculty === "" || rating === "") {
      alert("⚠️ Please fill all required fields!");
      return;
    }

    alert("✅ Feedback submitted successfully!");
    window.location.href = "thankyou.html";
  });
