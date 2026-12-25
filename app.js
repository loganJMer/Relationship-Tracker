import { fields, categories } from "./categories.js";
import { uploadEntry, modifyEntry, deleteEntry, fetchEntries, login, getSession } from "./database.js";


function showPage(page) {

    homePage.hidden = true;
    addPage.hidden = true;
    viewPage.hidden = true;
    entryPage.hidden = true;
    loginPage.hidden = true;

    page.hidden = false;

}

function getCategoryFields(category) {

    const categoryFields = categories[category].fields;
    const overrides = categories[category].overrides || {};

    return categoryFields.map(item => {

        // Handle regular fields
        if (typeof item === "string") {

            return {
                id: item,
                ...fields[item],
                ...overrides[item]
            };

        }

        // Handle customized field instances
        return {
            id: item.id,
            ...fields[item.field],
            label: item.label || fields[item.field].label,
            ...overrides[item.field]
        };

    });

}

function getEntries(category = "all") {

    let result = [...entries];

    if (category !== "all") {
        result = result.filter(entry => entry.category === category);
    }

    result.sort((a, b) => {

        const dateA = `${a.date}T${a.startTime || "00:00"}`;
        const dateB = `${b.date}T${b.startTime || "00:00"}`;

        return dateB.localeCompare(dateA);

    });

    return result;

}

function generateForm(category) {

    const categoryFields = getCategoryFields(category);

    entryFields.innerHTML = "";

    entryTitle.textContent = category.replace("_", " ");

    categoryFields.forEach(field => {

        const container = document.createElement("div");

        const label = document.createElement("label");
        label.textContent = field.label;
        label.htmlFor = field.id;

        const input = document.createElement(
            field.type === "textarea" ? "textarea" : "input"
        );

        if (field.type !== "textarea") {
            input.type = field.type;
        }

        input.id = field.id;
        input.name = field.id;
        input.required = !field.optional;

        container.appendChild(label);
        container.appendChild(input);

        entryFields.appendChild(container);

    });

}

function generateCategoryFilter() {

    Object.keys(categories).forEach(category => {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category.replace("_", " ");

        categoryFilter.appendChild(option);

    });

}

function displayEntries(entriesToDisplay) {

    entriesContainer.innerHTML = "";

    entriesToDisplay.forEach(entry => {

        const container = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = entry.title || entry.category.replace("_", " ");

        const details = document.createElement("p");

        details.textContent = [
            entry.date,
            entry.startTime,
            entry.location
        ].filter(Boolean).join(" · ");

        const modifyButton = document.createElement("button");
        modifyButton.textContent = "Modify";
        modifyButton.dataset.id = entry.id;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.dataset.id = entry.id;

        deleteButton.addEventListener("click", async () => {

            const confirmed = confirm("Are you sure you want to delete this entry?");

            if (!confirmed) {
                return;
            }

            const success = await deleteEntry(entry.id);

            if (!success) {
                return;
            }

            entries = entries.filter(e => e.id !== entry.id);

            displayEntries(getEntries(categoryFilter.value));

        });

        modifyButton.addEventListener("click", () => {
            document.getElementById("entry-back-button").dataset.target = "view-page";
            editingEntryId = entry.id;
            currentCategory = entry.category;

            generateForm(currentCategory);

            Object.entries(entry).forEach(([key, value]) => {

                const input = document.getElementById(key);

                if (input) {
                    input.value = value;
                }

            });

            showPage(entryPage);

        });


        container.appendChild(title);
        container.appendChild(details);
        container.appendChild(modifyButton);
        container.appendChild(deleteButton);

        entriesContainer.appendChild(container);

    });

}

const loginPage = document.getElementById("login-page");
const homePage = document.getElementById("home-page");
const addPage = document.getElementById("add-page");
const viewPage = document.getElementById("view-page");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");
const categoryFilter = document.getElementById("category-filter");
const entriesContainer = document.getElementById("entries-container");
const entryPage = document.getElementById("entry-page");
const entryForm = document.getElementById("entry-form");
const entryFields = document.getElementById("entry-fields");
const entryTitle = document.getElementById("entry-title");

let currentCategory = null;
let editingEntryId = null;
let entries = [];

document.getElementById("add-button").addEventListener("click", () => {showPage(addPage)});
document.getElementById("view-button").addEventListener("click", () => {showPage(viewPage)});
document.querySelectorAll(".back-button").forEach(button => {
    button.addEventListener("click", () => {
        const target = document.getElementById(button.dataset.target);
        showPage(target);
    });
});

document.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.category;
        currentCategory = category;
        editingEntryId = null;
        document.getElementById("entry-back-button").dataset.target = "add-page";
        generateForm(category);
        showPage(entryPage);

    });
});

loginForm.addEventListener("submit", async event => {

    event.preventDefault();

    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    const success = await login(email, password);

    if (success) {
        entries = await fetchEntries();
        displayEntries(getEntries(categoryFilter.value));
        showPage(homePage);
    } else {
        loginError.textContent = "Invalid email or password.";
    }

});

entryForm.addEventListener("submit", async event => {

    event.preventDefault();

    const formData = new FormData(entryForm);

    const entry = {
        category: currentCategory,
        ...Object.fromEntries(formData.entries())
    };

    if (editingEntryId !== null) {

        const success = await modifyEntry(editingEntryId, entry);

        if (!success) {
            return;
        }

        entries = entries.map(e =>
            e.id === editingEntryId
                ? { ...entry, id: editingEntryId }
                : e
        );

        editingEntryId = null;

    } else {

        const success = await uploadEntry(entry);

        if (!success) {
            return;
        }

        entries = await fetchEntries();

    }

    displayEntries(getEntries(categoryFilter.value));
    showPage(viewPage);

});

generateCategoryFilter();

categoryFilter.addEventListener("change", () => {
    displayEntries(getEntries(categoryFilter.value));
});


async function initializeApp() {

    const session = await getSession();

    if (session) {
        entries = await fetchEntries();
        displayEntries(getEntries(categoryFilter.value));
        showPage(homePage);
    } else {
        showPage(loginPage);
    }

}

initializeApp();