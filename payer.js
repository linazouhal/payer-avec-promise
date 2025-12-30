const payBtn = document.getElementById("payBtn");
const montantinput = document.getElementById("montant");
const result = document.getElementById("result");
const userSave = JSON.parse(sessionStorage.getItem("sessionUser"));
function verifierUtilisateur() {
  return new Promise((resolve, reject) => {
    

    if (verifyUser(userSave.email, userSave.password)) {
      resolve(userSave);
        
    } else {
      reject("Utilisateur non connecté");
    }
  });
}


function verifierMontant(montant) {
  return new Promise((resolve, reject) => {
    if (isNaN(montant) || montant <= 0) {
      reject("Montant invalide");
    } else {
      resolve(montant);
    }
  });
}

function verifierSolde(user, montant) {
  return new Promise((resolve, reject) => {
    if (user.balance < montant) {
      reject("Solde insuffisant");
    } else {
      resolve({ user, montant });
    }
  });
}

function effectuerPaiement(user, montant) {
  return new Promise((resolve) => {
    user.balance -= montant;

    user.transactions.push({
      date: new Date().toLocaleDateString(),
      desc: "Paiement",
      type: "Débit",
      amount: "-" + montant
    });

    sessionStorage.setItem("sessionUser", JSON.stringify(user));
    resolve("Paiement réussi");
  });
}


payBtn.addEventListener("click", () => {
  const montant = Number(montantinput.value);

  result.textContent = "Traitement...";
  result.style.color = "black";

  verifierUtilisateur()
    .then(user => verifierMontant(montant).then(() => user))
    .then(user => verifierSolde(user, montant))
    .then(({ user, montant }) => effectuerPaiement(user, montant))
    .then(message => {
      result.textContent = message;
      result.style.color = "green";

      setTimeout(() => {
        window.location.href = "/src/view/Dashboard.html";
      }, 1000);
    })
    .catch(error => {
      result.textContent = error;
      result.style.color = "red";
    });
});