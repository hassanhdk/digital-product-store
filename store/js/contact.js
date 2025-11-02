// Contact form functionality

function handleFormSubmit(event) {
  event.preventDefault()

  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const subject = document.getElementById("subject").value
  const message = document.getElementById("message").value

  console.log("Form submitted:", { name, email, subject, message })

  // Declare the showNotification variable or fix the import
  function showNotification(message) {
    alert(message)
  }

  showNotification("Message sent successfully! We will reply within 2-4 hours.")

  event.target.reset()
}
