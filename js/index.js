const modal = new bootstrap.Modal(document.getElementById("addContactModal"));

document.getElementById("addContactBtn").addEventListener("click", () => {
  modal.show();
});

var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailInput = document.getElementById("email");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var isFavInput = document.getElementById("isFav");
var isEmergencyInput = document.getElementById("isEmergency");

var contacts = [];
var favourites = [];
var emergencies = [];

function checkForm(element, msgId) {
  var regexes = {
    fullName: /^[a-zA-Z0-9_\-\u0600-\u06FF ]{3,15}$/,
    phoneNumber: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
    email: /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/,
  };

  var msg = document.getElementById(msgId);

  if (regexes[element.id].test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    msg.classList.add("d-none");
    return true;
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    msg.classList.remove("d-none");
    return false;
  }
}
let indexUpdated = null;

displayContacts();

function saveData() {
  if (
    checkForm(fullNameInput, "msgName") &&
    checkForm(phoneNumberInput, "msgPhone") &&
    (emailInput.value == "" || checkForm(emailInput, "msgEmail"))
  ) {
    console.log(`${groupInput} ${isFavInput.value} ${isEmergencyInput.value}`);
    var contact = {
      email: emailInput.value,
      name: fullNameInput.value,
      address: addressInput.value,
      phone: phoneNumberInput.value,
      group: groupInput.value,
      isFavourite: isFavInput.checked,
      isEmergency: isEmergencyInput.checked,
    };
    if (indexUpdated != null) {
      contacts[indexUpdated] = contact;
      localStorage.setItem("contacts", JSON.stringify(contacts));
      modal.hide();
      indexUpdated = null;
      Swal.fire({
        icon: "success",
        title: "Updated!",
        text: "Contact updated successfully",
        timer: 2000,
        showConfirmButton: false,
      });

      editIndex = null;
    } else {
      contacts.push(contact);
      localStorage.setItem("contacts", JSON.stringify(contacts));
      modal.hide();
      Swal.fire({
        icon: "success",
        title: "Saved!",
        text: "Contact added successfully",
        timer: 2000,
        showConfirmButton: false,
      });
    }
    clearInputs();
    displayContacts();
  } else if (
    fullNameInput.value == "" ||
    !checkForm(fullNameInput, "msgName")
  ) {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
      confirmButtonText: "OK",
    });
  } else if (
    phoneNumberInput.value == "" ||
    !checkForm(phoneNumberInput, "msgPhone")
  ) {
    Swal.fire({
      icon: "error",
      title: "Missing phone",
      text: "Please enter a phone Number for the contact!",
      confirmButtonText: "OK",
    });
  } else if (email.value != "" && !checkForm(emailInput, "msgEmail")) {
    Swal.fire({
      icon: "error",
      title: "InValid Email",
      text: "Please enter a valid email for the contact!",
      confirmButtonText: "OK",
    });
  }
}

function getLettersName(name) {
  const parts = name.trim().split(/\s+/);

  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }

  return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
}

function displayContacts() {
  let searchInput = document.getElementById("searchInput");

  let favouritesCount = 0;
  let emergenciesCount = 0;

  contactsLocale = localStorage.getItem("contacts");
  contacts = JSON.parse(contactsLocale) ?? [];
  let content = "";
  let favouritesContent = "";
  let emergenciesContent = "";

  for (var i = 0; i < contacts.length; i++) {
    if (
      contacts[i].name
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      contacts[i].email
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      contacts[i].phone.includes(searchInput.value)
    ) {
      content += ` <div class="col-12 col-sm-12 col-md-8 col-lg-6">
                <div class="contact-card h-100 d-flex flex-column">
                  <div class="card-body flex-grow-1 card-item p-2">
                    <div class="d-flex gap-3 align-items-start">
                      <div class="avatar">${getLettersName(
                        contacts[i].name
                      )}</div>

                      <div class="flex-grow-1">
                        <h6 class="fw-semibold mb-1 text-truncate">
                          ${contacts[i].name}
                        </h6>

                        <div
                          class="d-flex align-items-center gap-2 text-muted small"
                        >
                          <span class="icon-sm bg-primary-subtle text-primary">
                            <i class="fa-solid fa-phone"></i>
                          </span>
                          <span class="text-truncate">${
                            contacts[i].phone
                          }</span>
                        </div>
                      </div>
                    </div>

                    <div class="mt-3">
                      <div class="d-flex align-items-center gap-2 mb-2">
                        ${
                          contacts[i].email
                            ? `
                          <span class="icon-sm bg-violet">
                          <i class="fa-solid fa-envelope"></i>
                        </span>
                            <span class="text-muted small text-truncate">
                              ${contacts[i].email}
                            </span>
                          `
                            : ``
                        }
                        
                      </div>
                      ${
                        contacts[i].address
                          ? `
                          <div class="d-flex align-items-center gap-2">
                            <span class="icon-sm bg-emerald">
                              <i class="fa-solid fa-location-dot"></i>
                            </span>
                            <span class="text-muted small text-truncate c">
                              ${contacts[i].address}
                            </span>
                          </div>
                        `
                          : ``
                      }
                    
                    ${
                      contacts[i].group != "" &&
                      contacts[i].group != "Select a group"
                        ? `<span class="badge bg-primary-subtle text-primary mt-3">
                          ${contacts[i].group}
                        </span>`
                        : `<span class=" text-primary mt-3">
                         
                        </span>`
                    }
                      
                    </div>
                  </div>

                  <div
                    class="card-footer d-flex justify-content-between align-items-center"
                  >
                    <div class="d-flex gap-2">
                      <button class="action-btn text-success">
                        <i class="fa-solid fa-phone"></i>
                      </button>
                      ${
                        contacts[i].email
                          ? `
                           <button class="action-btn icon-sm bg-violet text-violet">
                        <i class="fa-solid fa-envelope"></i>
                      </button>
                        `
                          : ``
                      }
                     
                    </div>

                    <div class="d-flex gap-2">
                      <button onclick="favoutriteClicked(${i})" class="action-btn text-warning">
                      ${
                        contacts[i].isFavourite
                          ? `<i class="fa-solid fa-star text-warning"></i>`
                          : `<i class="fa-regular fa-star text-warning"></i>`
                      }
                        
                      </button>
                      <button onclick="emergencyClicked(${i})" class="action-btn text-danger">
                      ${
                        contacts[i].isEmergency
                          ? `<i class="fa-solid fa-heart-pulse text-danger"></i>`
                          : `<i class="fa-regular fa-heart text-danger"></i>`
                      }
                      </button>
                      <button onclick="updateItem(${i})" class="action-btn text-primary">
                        <i class="fa-solid fa-pen"></i>
                      </button>
                      <button  onclick="deleteContact(${i})" class="action-btn text-danger ">
                        <i class="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>`;
    }
    if (contacts[i].isFavourite) {
      favouritesCount += 1;
      favouritesContent += `
                <a href="tel:${
                  contacts[i].phone
                }" class="favorite-item d-flex align-items-center">
                  <div class="avatar avatar-indigo">${getLettersName(
                    contacts[i].name
                  )}</div>
          
                  <div class="flex-grow-1 ms-2 overflow-hidden">
                    <h6 class="mb-0 text-truncate">${contacts[i].name}</h6>
                    <small class="text-muted text-truncate d-block">${
                      contacts[i].phone
                    }</small>
                  </div>
          
                  <div class="call-icon ms-2">
                    <i class="fa-solid fa-phone"></i>
                  </div>
                </a>`;
    }
    if (contacts[i].isEmergency) {
      emergenciesCount += 1;
      emergenciesContent += ` <a href="tel:${
        contacts[i].phone
      }" class="emergency-item d-flex align-items-center">
                  <div class="avatar avatar-rose">${getLettersName(
                    contacts[i].name
                  )}</div>
          
                  <div class="flex-grow-1 ms-2 overflow-hidden">
                    <h6 class="mb-0 text-truncate">${contacts[i].name}</h6>
                    <small class="text-muted d-block text-truncate">${
                      contacts[i].phone
                    }</small>
                  </div>
          
                  <div class="call-icon-rose ms-2">
                    <i class="fa-solid fa-phone"></i>
                  </div>
                </a>`;
    }
  }

  document.getElementById("contacts").innerHTML = content;
  document.getElementById("favourites").innerHTML = favouritesContent;
  document.getElementById("emergencies").innerHTML = emergenciesContent;
  document.getElementById("total").innerHTML = contacts.length;
  document.getElementById("fav-count").innerHTML = favouritesCount;
  document.getElementById("emergency-count").innerHTML = emergenciesCount;
}

function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "This action cannot be undone!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc3545",
    cancelButtonColor: "#6c757d",
    confirmButtonText: "Yes, delete",
    cancelButtonText: "Cancel",
    reverseButtons: true,
  }).then((result) => {
    if (result.isConfirmed) {
      contacts.splice(index, 1);
      localStorage.setItem("contacts", JSON.stringify(contacts));
      displayContacts();
    }
  });
 
}

function favoutriteClicked(index) {
  contacts[index].isFavourite = !contacts[index].isFavourite;
  localStorage.setItem("contacts", JSON.stringify(contacts));
  displayContacts();
}

function emergencyClicked(index) {
  contacts[index].isEmergency = !contacts[index].isEmergency;
  localStorage.setItem("contacts", JSON.stringify(contacts));
  displayContacts();
}

function updateItem(index) {
  indexUpdated = index;
  var item = contacts[index];

  fullNameInput.value = item.name;
  phoneNumberInput.value = item.phone;
  emailInput.value = item.email;
  addressInput.value = item.address;
  groupInput.value = item.group;
  isFavInput.checked = item.isFavourite;
  isEmergencyInput.checked = item.isEmergency;

  modal.show();
}


function clearInputs(){
  fullNameInput.value = '';
  phoneNumberInput.value = '';
  emailInput.value = '';
  addressInput.value = '';
  groupInput.value = '';
  isFavInput.checked = '';
  isEmergencyInput.checked = '';
}