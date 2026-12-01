# 📱 Contact List Web Application (Phone Book)

A lightweight, responsive web-based Contact List (Phone Book) application built with **HTML5**, **jQuery**, **jQuery Mobile**, and **CSS3**. The app allows users to create, view, edit, search, and delete contacts, with full data persistence using browser `localStorage`.

---

## 🚀 Features

- **📇 Contact List & Search**: View all saved contacts in a list format with instant real-time filtering and search capabilities.
- **➕ Add & Edit Contacts**: Simple and intuitive form to create new contacts or update existing contact information.
- **🔍 Detailed Contact View**: Tap on any contact to view detailed information including phone number, email address, gender, and avatar.
- **📞 Quick Call & Email**: Clickable links for phone (`tel:`) and email (`mailto:`) to quickly initiate calls or send emails directly from the app.
- **🗑️ Delete Confirmation**: Built-in modal dialog to confirm before permanently deleting a contact.
- **💾 Local Storage Persistence**: All contact data is saved locally in the browser (`localStorage`), ensuring data persists across page refreshes.
- **✔️ Form Validation**: Real-time client-side input validation for required fields, exact 11-digit phone number format, and valid email format.
- **🎨 Custom Mobile Theme**: Responsive purple-themed UI powered by jQuery Mobile and custom CSS styling.

---

## 🛠️ Technology Stack

| Component | Technology / Library |
| :--- | :--- |
| **Frontend Layout** | HTML5 (Single-Page Application structure using jQuery Mobile pages) |
| **UI Framework** | [jQuery Mobile 1.4.5](https://jquerymobile.com/) |
| **DOM Manipulation** | [jQuery 1.11.1](https://jquery.com/) |
| **Styling & Theme** | Custom CSS3 (`contactList.css`) + jQuery Mobile CSS |
| **Data Storage** | HTML5 `localStorage` (`phonebook_contacts`) |

---

## 📁 Project Structure

```text
web_final_project/
├── contactList.html   # Main HTML file containing SPA page markup (#list-page, #details-page, #form-page, #delete-dialog)
├── contactList.js     # JavaScript logic for CRUD operations, validation, rendering, and event handlers
├── contactList.css    # Custom purple theme styles, avatar styling, and responsive validation messages
└── README.md          # Project documentation
```

---

## 📋 Data Validation Rules

The application enforces client-side validation rules when adding or editing contacts:

- **Name**: Required field.
- **Phone Number**: Required field. Must contain **exactly 11 digits** (`0-9`).
- **Email Address**: Required field. Must conform to a valid email structure (e.g., `user@domain.com`).
- **Gender**: Required radio selection (defaults to *Male*). Avatar dynamically changes based on gender (*Male* / *Female*).

---

## 💻 How to Run the Application

1. **Clone or Download** the repository to your local computer.
2. **Open `contactList.html`** in any modern web browser (e.g., Chrome, Firefox, Safari, Edge).
   - No server installation or build steps required.
   - Works offline using standard browser web features.
3. Alternatively, host the files on any static web server (such as GitHub Pages, Live Server in VS Code/Android Studio, or Apache/Nginx).

---

## 📖 Usage Guide

1. **Viewing Contacts**:
   - Open the app to see the list of existing contacts.
   - Use the filter input at the top of the list to quickly search contacts by name or phone.
2. **Adding a Contact**:
   - Click the **Add** button in the top header.
   - Fill in the contact details and click **Save**.
3. **Viewing Contact Details**:
   - Tap on any contact item from the list to view full details.
4. **Editing a Contact**:
   - From the details view, tap **Edit**.
   - Modify the fields and tap **Save**.
5. **Deleting a Contact**:
   - From the details view, tap **Delete**.
   - Confirm deletion in the modal dialog.
