  emailjs.init("c7dEvJy6D0zD1SvGi");
 
  // Scroll reveal
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
 
  // Send email
  function send(btn) {
    const name = document.getElementById('fname').value.trim();
    const email = document.getElementById('femail').value.trim();
    const message = document.getElementById('fmessage').value.trim();
 
    if (!name || !email || !message) {
      alert('Please fill in all fields.');
      return;
    }
 
    btn.textContent = 'Sending…';
    btn.disabled = true;
 
    emailjs.send("service_oxp5p7p", "template_tatzx0s", {
      name: name,
      email: email,
      message: message,
    })
    .then(() => {
      btn.textContent = 'Sent ✓';
      document.getElementById('fname').value = '';
      document.getElementById('femail').value = '';
      document.getElementById('fmessage').value = '';
      setTimeout(() => { btn.textContent = 'Send Message'; btn.disabled = false; }, 3000);
    })
    .catch((error) => {
      console.error('EmailJS error:', error);
      btn.textContent = 'Failed — try again';
      btn.disabled = false;
    });
  }