// Auto Review Slider
let reviews = document.querySelectorAll('.review');
let index = 0;

function showNextReview() {
  reviews[index].classList.remove('active');
  index = (index + 1) % reviews.length;
  reviews[index].classList.add('active');
}

setInterval(showNextReview, 3000); // change every 3 seconds

// Newsletter Subscription Message
const form = document.getElementById('newsletterForm');
const emailInput = document.getElementById('emailInput');
const msg = document.getElementById('subscribeMsg');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (emailInput.value === '') {
    msg.textContent = '⚠️ Please enter your email!';
    msg.style.color = 'red';
  } else {
    msg.textContent = '✅ Thank you for subscribing!';
    msg.style.color = 'green';
    emailInput.value = '';
  }
});