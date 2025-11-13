$(document).on("pagecreate", "#list-page", function () {
    var contacts = [];
    var currentContactIndex = null;

    function loadContacts() {
        var contactsString = localStorage.getItem("phonebook_contacts");
        if (contactsString) {
            contacts = JSON.parse(contactsString);
        }
    }

    function saveContacts() {
        localStorage.setItem("phonebook_contacts", JSON.stringify(contacts));
    }

    function renderContactList() {
        var $list = $("#contact-list");
        var $noContactsMessage = $("#no-contacts-msg");

        $list.empty(); 

        if (contacts.length === 0) {
            $noContactsMessage.show(); 
            $list.hide();
        } else {
            $noContactsMessage.hide(); 
            $list.show(); 

            contacts.forEach(function (contact, index) {
                var avatar =
                    contact.gender === "Female"
                        ? "https://placehold.co/50x50/E8D5C4/A98A74?text=F"
                        : "https://placehold.co/50x50/D4E6F1/7FB3D5?text=M";

                $list.append(
                    "<li>" +
                    '<a href="#details-page" class="contact-link" data-index="' +
                    index +
                    '">' +
                    '<img src="' +
                    avatar +
                    '" class="contact-img" alt="Avatar">' +
                    "<h2>" +
                    contact.name +
                    "</h2>" +
                    "</a>" +
                    '<a href="tel:' +
                    contact.phone +
                    '" class="call-link" data-icon="phone" data-iconpos="notext" data-theme="b" data-ajax="false">Call</a>' +
                    "</li>"
                );
            });
        }

        $list.listview("refresh");
    }

    function onContactClick(e) {
        var index = $(e.currentTarget).data("index");
        currentContactIndex = index;
    }

    function onCallClick(e) {
        e.stopPropagation();
    }

    function renderDetailsPage() {
        if (
            currentContactIndex === null ||
            currentContactIndex >= contacts.length
        ) {
            $.mobile.changePage("#list-page");
            return;
        }

        var contact = contacts[currentContactIndex];
        var avatar =
            contact.gender === "Female"
                ? "https://placehold.co/100x100/E8D5C4/A98A74?text=F"
                : "https://placehold.co/100x100/D4E6F1/7FB3D5?text=M";

        $("#details-header").text(contact.name);
        $("#details-img").attr("src", avatar);
        $("#details-name").text(contact.name);
        $("#details-phone-link")
            .text(contact.phone)
            .attr("href", "tel:" + contact.phone);
        $("#details-email-link")
            .text(contact.email)
            .attr("href", "mailto:" + contact.email);
        $("#details-gender").text(contact.gender);
        $("#btn-call")
            .attr("href", "tel:" + contact.phone)
            .attr("data-ajax", "false");
    }

    function onAddClick() {
        currentContactIndex = null;
        $("#form-header").text("New Contact");
        clearForm();
    }

    function onEditClick() {
        if (currentContactIndex === null) return;

        var contact = contacts[currentContactIndex];
        $("#form-header").text("Edit Contact");
        $("#error-form").hide();

        $("#form-name").val(contact.name);
        $("#form-phone").val(contact.phone);
        $("#form-email").val(contact.email);

        if (contact.gender === "Female") {
            $("#form-gender-female")
                .prop("checked", true)
                .checkboxradio("refresh");
            $("#form-gender-male")
                .prop("checked", false)
                .checkboxradio("refresh");
        } else {
            $("#form-gender-male")
                .prop("checked", true)
                .checkboxradio("refresh");
            $("#form-gender-female")
                .prop("checked", false)
                .checkboxradio("refresh");
        }
    }

    function clearForm() {
        $("#error-name").text("");
        $("#error-phone").text("");
        $("#error-email").text("");

        $("#form-name").val("");
        $("#form-phone").val("");
        $("#form-email").val("");
        $("#form-gender-male").prop("checked", true).checkboxradio("refresh");
        $("#form-gender-female")
            .prop("checked", false)
            .checkboxradio("refresh");
    }

    function onSaveClick(e) {
        e.preventDefault();

        $("#error-name").text("");
        $("#error-phone").text("");
        $("#error-email").text("");

        var isValid = true;

        var name = $("#form-name").val().trim();
        var phone = $("#form-phone").val().trim();
        var email = $("#form-email").val().trim();

        if (name === "") {
            $("#error-name").text("Name is required.");
            isValid = false;
        }

        if (phone === "") {
            $("#error-phone").text("Phone number is required.");
            isValid = false; 
        } else if (/^\d+$/.test(phone) === false) {
            $("#error-phone").text(
                "Phone number must contain only digits (0-9)."
            );
            isValid = false;
        } else if (phone.length !== 11) {
            $("#error-phone").text("Phone number must be exactly 11 digits.");
            isValid = false; 
        }

        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {
            $("#error-email").text("Email is required.");
        } else if (email !== "") {
            if (emailRegex.test(email) === false) {
                $("#error-email").text(
                    "Please enter a valid format (e.g., name@domain.com)."
                );
                isValid = false; 
            }
        }

        if (isValid === true) {
            var contactData = {
                name: name,
                phone: phone,
                email: $("#form-email").val().trim(),
                gender: $("input[name='gender']:checked").val(),
            };

            if (currentContactIndex !== null) {
                contacts[currentContactIndex] = contactData;
            } else {
                contacts.push(contactData);
            }

            saveContacts();
            clearForm();
            $.mobile.changePage("#list-page");
        }
    }

    function onDeleteClick() {
        if (currentContactIndex === null) return;

        contacts.splice(currentContactIndex, 1);
        saveContacts();
        currentContactIndex = null;
        $.mobile.changePage("#list-page");
    }

    $(document).on("pagebeforeshow", "#list-page", renderContactList);
    $(document).on("click", "#contact-list .contact-link", onContactClick);
    $(document).on("click", "#contact-list .call-link", onCallClick);
    $(document).on("click", "#add-btn", onAddClick);
    $(document).on("click", "#btn-edit", onEditClick);
    $(document).on("click", "#save-btn", onSaveClick);
    $(document).on("click", "#btn-confirm-delete", onDeleteClick);
    $(document).on("pagebeforeshow", "#details-page", renderDetailsPage);

    loadContacts();
});