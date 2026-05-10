var form = document.getElementById("my-form");

async function handleSubmit(event) {
  event.preventDefault(); // Matkhalich el page t-reloadi
  var status = document.getElementById("status");
  var data = new FormData(event.target);

  status.innerHTML = "En train d'envoyer..."; // N-warriw el user eli el ba3then bda

  fetch(event.target.action, {
    method: form.method,
    body: data,
    headers: {
        'Accept': 'application/json'
    }
  }).then(response => {
    if (response.ok) {
      status.style.color = "green";
      status.innerHTML = "Mérci! El message wsel mrigel.";
      form.reset(); // N-farghou el formulaire
    } else {
      status.style.color = "red";
      status.innerHTML = "Oops! Thamma moshkla, thabet fel ID mte3ek.";
    }
  }).catch(error => {
    status.style.color = "red";
    status.innerHTML = "Oops! Thamma moshkla fel connexion.";
  });
}

form.addEventListener("submit", handleSubmit);



const modeToggle = document.getElementById('mode-toggle');

modeToggle.addEventListener('change', () => {
  document.body.classList.toggle('dark-mode');
  
  // Nsi7a: Sajjel el preference mta3 el user bech ki ya3mel refresh may-dhi3ch
  if (document.body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});

// Thabet chnowa khtar el user el marra elli fetet
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-mode');
  modeToggle.checked = true;
}