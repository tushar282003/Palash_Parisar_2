// Function to check login status and update button
function updateAuthButton() {
  // Get the auth button element
  const authButton = document.getElementById('authButton');

  // Check if user is logged in by checking localStorage
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  if (isLoggedIn) {
    // If logged in, show "Logout"
    authButton.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
    authButton.href = '#'; // Prevent default link behavior
    authButton.onclick = function() {
      // On logout click, clear login status
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('currentUser');
      // Reload the page to update the button
      location.reload();
    };
  } else {
    // If not logged in, show "Login"
    authButton.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login';
    authButton.href = '#'; // Prevent default link behavior
    authButton.onclick = function() {
      // Show the login modal
      const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
      loginModal.show();
    };
  }
}

// Handle login form submission
document.getElementById('loginForm').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent default form submission

  // Get input values
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  // Validate: Check if fields are not empty
  if (!email || !password) {
    alert('Email and password are required!');
    return;
  }

  // Get user data from localStorage
  const storedUser = localStorage.getItem('user');

  // Check if user exists
  if (!storedUser) {
    alert('No user found. Please signup first!');
    return;
  }

  // Parse user data
  const user = JSON.parse(storedUser);

  // Validate email and password
  if (user.email === email && user.password === password) {
    // Login successful: Save login status
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', email);

    // Close the modal
    const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
    loginModal.hide();

    // Update the button
    updateAuthButton();

    //alert("Login successful!");
  } else {
    alert('Invalid email or password!');
  }
});

// Handle signup form submission
document.getElementById('signupForm').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent default form submission

  // Get input values
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value.trim();

  // Validate: Check if fields are not empty
  if (!name || !email || !password) {
    alert('All fields are required!');
    return;
  }

  // Validate email format (basic check)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address!');
    return;
  }

  // Check if user already exists (by email)
  const existingUser = localStorage.getItem('user');
  if (existingUser) {
    const userData = JSON.parse(existingUser);
    if (userData.email === email) {
      alert('User with this email already exists!');
      return;
    }
  }

  // Create user object
  const user = {
    name: name,
    email: email,
    password: password
  };

  // Save user data to localStorage
  localStorage.setItem('user', JSON.stringify(user));

  // Close the signup modal
  const signupModal = bootstrap.Modal.getInstance(document.getElementById('signupModal'));
  signupModal.hide();

  // Show login modal
  const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
  loginModal.show();

  alert('Signup successful! Please login.');
});

// Call the function when the page loads
document.addEventListener('DOMContentLoaded', updateAuthButton);
