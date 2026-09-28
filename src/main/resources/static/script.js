/* =========================================================
   DONATEHUB - COMPLETE CRUD SCRIPT
   ========================================================= */

const API = {
    drives: "/api/drives",
    donors: "/api/donors",
    items: "/api/items",
    recipients: "/api/recipients",
    distributions: "/api/distributions"
};

let drives = [];
let donors = [];
let items = [];
let recipients = [];
let distributions = [];

let deleteCallback = null;


/* =========================================================
   INITIAL LOAD
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    setupNavigation();
    setupForms();

    setToday();

    loadAllData();

});


/* =========================================================
   NAVIGATION
   ========================================================= */

function setupNavigation() {

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            const page = link.dataset.page;

            showPage(page);

        });

    });

}


function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {

        page.classList.remove("active-page");

    });


    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active-page");
    }


    document.querySelectorAll(".nav-link").forEach(link => {

        link.classList.remove("active");

        if (link.dataset.page === pageId) {
            link.classList.add("active");
        }

    });


    const breadcrumb = document.getElementById("breadcrumbPage");

    const names = {
        dashboard: "Dashboard",
        drives: "Donation Drives",
        donors: "Donors",
        items: "Donated Items",
        recipients: "Recipients",
        distributions: "Distributions"
    };

    if (breadcrumb) {
        breadcrumb.textContent = names[pageId] || "Dashboard";
    }

}


/* =========================================================
   API HELPER
   ========================================================= */

async function apiRequest(url, options = {}) {

    const response = await fetch(url, {

        headers: {
            "Content-Type": "application/json"
        },

        ...options

    });


    let data = null;

    try {
        data = await response.json();
    } catch {
        data = null;
    }


    if (!response.ok) {

        const message =
            data?.message ||
            data?.error ||
            "Something went wrong";

        throw new Error(message);

    }


    return data;

}


/* =========================================================
   LOAD ALL DATA
   ========================================================= */

async function loadAllData() {

    try {

        [
            drives,
            donors,
            items,
            recipients,
            distributions
        ] = await Promise.all([

            apiRequest(API.drives),
            apiRequest(API.donors),
            apiRequest(API.items),
            apiRequest(API.recipients),
            apiRequest(API.distributions)

        ]);


        updateStatistics();

        renderDashboard();

        renderDrives();

        renderDonors();

        renderItems();

        renderRecipients();

        renderDistributions();

        populateDropdowns();

    } catch (error) {

        console.error(error);

        showToast(
            "Unable to load data. Check Spring Boot.",
            "error"
        );

    }

}


/* =========================================================
   DASHBOARD
   ========================================================= */

function updateStatistics() {

    document.getElementById("driveCount").textContent =
        drives.length;

    document.getElementById("donorCount").textContent =
        donors.length;

    document.getElementById("itemCount").textContent =
        items.length;

    document.getElementById("distributionCount").textContent =
        distributions.length;

}


function renderDashboard() {

    renderDashboardDrives();

    renderDashboardDonors();

    renderDashboardItems();

}


function renderDashboardDrives() {

    const container =
        document.getElementById("dashboardDrives");

    if (!container) return;


    if (drives.length === 0) {

        container.innerHTML = emptySmall(
            "No donation drives yet."
        );

        return;

    }


    container.innerHTML = drives
        .slice(0, 3)
        .map(drive => {

            return `

                <div class="drive-row">

                    <div class="drive-info">

                        <div class="drive-icon">
                            ◈
                        </div>

                        <div>

                            <strong>
                                ${escapeHtml(drive.name)}
                            </strong>

                            <small>
                                ${formatDate(drive.startDate)}
                                →
                                ${formatDate(drive.endDate)}
                            </small>

                        </div>

                    </div>

                    <span class="badge badge-books">
                        Active
                    </span>

                </div>

            `;

        })
        .join("");

}


function renderDashboardDonors() {

    const container =
        document.getElementById("dashboardDonors");

    if (!container) return;


    if (donors.length === 0) {

        container.innerHTML =
            emptySmall("No donors yet.");

        return;

    }


    container.innerHTML = donors
        .slice(-5)
        .reverse()
        .map(donor => {

            return `

                <div class="mini-record">

                    <div class="mini-avatar">
                        ${getInitial(donor.name)}
                    </div>

                    <div class="mini-record-info">

                        <strong>
                            ${escapeHtml(donor.name)}
                        </strong>

                        <small>
                            Donor #${donor.id}
                        </small>

                    </div>

                </div>

            `;

        })
        .join("");

}


function renderDashboardItems() {

    const container =
        document.getElementById("dashboardItems");

    if (!container) return;


    if (items.length === 0) {

        container.innerHTML =
            emptySmall("No donations yet.");

        return;

    }


    container.innerHTML = items
        .slice(-5)
        .reverse()
        .map(item => {

            const donorName =
                item.donor?.name || "Unknown donor";

            return `

                <div class="mini-record">

                    <div class="mini-avatar">

                        ${
                item.category === "BOOKS"
                    ? "📚"
                    : "👕"
            }

                    </div>

                    <div class="mini-record-info">

                        <strong>
                            ${item.category}
                        </strong>

                        <small>
                            ${escapeHtml(donorName)}
                        </small>

                    </div>

                </div>

            `;

        })
        .join("");

}


/* =========================================================
   DONATION DRIVE CRUD
   ========================================================= */

function openDriveForm(drive = null) {

    const form =
        document.getElementById("driveForm");

    form.classList.remove("hidden");


    if (drive) {

        document.getElementById("editDriveId").value =
            drive.id;

        document.getElementById("driveName").value =
            drive.name;

        document.getElementById("driveStart").value =
            drive.startDate;

        document.getElementById("driveEnd").value =
            drive.endDate;

        document.getElementById("driveSubmitBtn")
            .textContent = "Update Drive";

    } else {

        document.getElementById("editDriveId").value = "";

        document.getElementById("driveName").value = "";

        document.getElementById("driveStart").value = "";

        document.getElementById("driveEnd").value = "";

        document.getElementById("driveSubmitBtn")
            .textContent = "Create Drive";

    }


    form.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


function closeDriveForm() {

    document
        .getElementById("driveForm")
        .classList.add("hidden");

}


async function saveDrive(event) {

    event.preventDefault();


    const id =
        document.getElementById("editDriveId").value;


    const body = {

        name:
        document.getElementById("driveName").value,

        startDate:
        document.getElementById("driveStart").value,

        endDate:
        document.getElementById("driveEnd").value

    };


    try {

        if (id) {

            await apiRequest(
                `${API.drives}/${id}`,
                {
                    method: "PUT",
                    body: JSON.stringify(body)
                }
            );

            showToast(
                "Donation drive updated successfully!",
                "success"
            );

        } else {

            await apiRequest(
                API.drives,
                {
                    method: "POST",
                    body: JSON.stringify(body)
                }
            );

            showToast(
                "Donation drive created successfully!",
                "success"
            );

        }


        closeDriveForm();

        await loadAllData();

    } catch (error) {

        showToast(error.message, "error");

    }

}


async function deleteDrive(id) {

    openConfirmModal(
        "Delete Donation Drive?",
        "This action will permanently delete the selected drive.",
        async () => {

            try {

                await apiRequest(
                    `${API.drives}/${id}`,
                    {
                        method: "DELETE"
                    }
                );


                showToast(
                    "Donation drive deleted.",
                    "success"
                );


                await loadAllData();

            } catch (error) {

                showToast(
                    error.message,
                    "error"
                );

            }

        }
    );

}


function renderDrives() {

    const container =
        document.getElementById("drivesGrid");

    if (!container) return;


    if (drives.length === 0) {

        container.innerHTML = emptyState(
            "◈",
            "No Donation Drives",
            "Create your first donation campaign."
        );

        return;

    }


    container.innerHTML = drives.map(drive => {

        return `

            <div class="data-card">

                <div class="data-card-top">

                    <div class="data-icon">
                        ◈
                    </div>

                    <span class="badge badge-books">
                        Drive #${drive.id}
                    </span>

                </div>


                <h3>
                    ${escapeHtml(drive.name)}
                </h3>


                <p>
                    <strong>Start:</strong>
                    ${formatDate(drive.startDate)}
                </p>


                <p>
                    <strong>End:</strong>
                    ${formatDate(drive.endDate)}
                </p>


                <div class="crud-actions">

                    <button
                        class="edit-btn"
                        onclick='editDrive(${JSON.stringify(drive)})'>

                        ✏ Edit

                    </button>


                    <button
                        class="delete-btn"
                        onclick="deleteDrive(${drive.id})">

                        🗑 Delete

                    </button>

                </div>

            </div>

        `;

    }).join("");

}


function editDrive(drive) {

    showPage("drives");

    openDriveForm(drive);

}


/* =========================================================
   DONOR CRUD
   ========================================================= */

async function saveDonor(event) {

    event.preventDefault();


    const id =
        document.getElementById("editDonorId").value;


    const body = {

        name:
        document.getElementById("donorName").value

    };


    try {

        if (id) {

            await apiRequest(
                `${API.donors}/${id}`,
                {
                    method: "PUT",
                    body: JSON.stringify(body)
                }
            );

            showToast(
                "Donor updated successfully!",
                "success"
            );

        } else {

            await apiRequest(
                API.donors,
                {
                    method: "POST",
                    body: JSON.stringify(body)
                }
            );

            showToast(
                "Donor added successfully!",
                "success"
            );

        }


        resetDonorForm();

        await loadAllData();

    } catch (error) {

        showToast(error.message, "error");

    }

}


function editDonor(donor) {

    showPage("donors");


    document.getElementById("editDonorId").value =
        donor.id;

    document.getElementById("donorName").value =
        donor.name;


    document.getElementById("donorSubmitBtn")
        .textContent = "Update Donor";


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


async function deleteDonor(id) {

    openConfirmModal(
        "Delete Donor?",
        "The selected donor will be permanently removed.",
        async () => {

            try {

                await apiRequest(
                    `${API.donors}/${id}`,
                    {
                        method: "DELETE"
                    }
                );


                showToast(
                    "Donor deleted successfully.",
                    "success"
                );


                await loadAllData();

            } catch (error) {

                showToast(
                    error.message,
                    "error"
                );

            }

        }
    );

}


function resetDonorForm() {

    document.getElementById("editDonorId").value = "";

    document.getElementById("donorName").value = "";

    document.getElementById("donorSubmitBtn")
        .textContent = "Add Donor";

}


function renderDonors() {

    const container =
        document.getElementById("donorsGrid");

    if (!container) return;


    if (donors.length === 0) {

        container.innerHTML = emptyState(
            "♙",
            "No Donors Yet",
            "Add your first generous donor."
        );

        return;

    }


    container.innerHTML = donors.map(donor => {

        return `

            <div class="data-card">

                <div class="data-card-top">

                    <div class="data-icon">
                        ♙
                    </div>

                    <span class="badge badge-books">
                        #${donor.id}
                    </span>

                </div>


                <h3>
                    ${escapeHtml(donor.name)}
                </h3>


                <p>
                    Registered donor
                </p>


                <div class="crud-actions">

                    <button
                        class="edit-btn"
                        onclick='editDonor(${JSON.stringify(donor)})'>

                        ✏ Edit

                    </button>


                    <button
                        class="delete-btn"
                        onclick="deleteDonor(${donor.id})">

                        🗑 Delete

                    </button>

                </div>

            </div>

        `;

    }).join("");

}


/* =========================================================
   DONATED ITEM CRUD
   ========================================================= */

async function saveItem(event) {

    event.preventDefault();


    const id =
        document.getElementById("editItemId").value;


    const category =
        document.getElementById("itemCategory").value;

    const condition =
        document.getElementById("itemCondition").value;

    const driveId =
        document.getElementById("itemDrive").value;

    const donorId =
        document.getElementById("itemDonor").value;


    if (!category ||
        !condition ||
        !driveId ||
        !donorId) {

        showToast(
            "Please fill all donation details.",
            "error"
        );

        return;

    }


    const body = {

        category: category,

        condition: condition

    };


    try {

        const url = id

            ? `${API.items}/${id}?driveId=${driveId}&donorId=${donorId}`

            : `${API.items}?driveId=${driveId}&donorId=${donorId}`;


        await apiRequest(
            url,
            {
                method: id ? "PUT" : "POST",
                body: JSON.stringify(body)
            }
        );


        showToast(
            id
                ? "Donation updated successfully!"
                : "Donation added successfully!",
            "success"
        );


        resetItemForm();

        await loadAllData();

    } catch (error) {

        showToast(
            error.message,
            "error"
        );

    }

}


function editItem(item) {

    showPage("items");


    document.getElementById("editItemId").value =
        item.id;

    document.getElementById("itemCategory").value =
        item.category;

    document.getElementById("itemCondition").value =
        item.condition;


    if (item.drive) {

        document.getElementById("itemDrive").value =
            item.drive.id;

    }


    if (item.donor) {

        document.getElementById("itemDonor").value =
            item.donor.id;

    }


    document.getElementById("itemFormTitle")
        .textContent = "Update Donated Item";

    document.getElementById("itemSubmitBtn")
        .textContent = "Update Donation";


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


async function deleteItem(id) {

    openConfirmModal(
        "Delete Donation?",
        "This donated item will be permanently removed.",
        async () => {

            try {

                await apiRequest(
                    `${API.items}/${id}`,
                    {
                        method: "DELETE"
                    }
                );


                showToast(
                    "Donation deleted successfully.",
                    "success"
                );


                await loadAllData();

            } catch (error) {

                showToast(
                    error.message,
                    "error"
                );

            }

        }
    );

}


function resetItemForm() {

    document.getElementById("editItemId").value = "";

    document.getElementById("itemCategory").value = "";

    document.getElementById("itemCondition").value = "";

    document.getElementById("itemDrive").value = "";

    document.getElementById("itemDonor").value = "";


    document.getElementById("itemFormTitle")
        .textContent = "Add Donated Item";

    document.getElementById("itemSubmitBtn")
        .textContent = "Add Donation";

}


function renderItems() {

    const container =
        document.getElementById("itemsGrid");

    if (!container) return;


    if (items.length === 0) {

        container.innerHTML = emptyState(
            "▣",
            "No Donations Yet",
            "Record your first donated book or clothing item."
        );

        return;

    }


    container.innerHTML = items.map(item => {

        const driveName =
            item.drive?.name || "Unknown drive";

        const donorName =
            item.donor?.name || "Unknown donor";


        const categoryClass =
            item.category === "BOOKS"
                ? "badge-books"
                : "badge-clothes";


        const conditionClass =
            item.condition === "NEW"
                ? "badge-new"
                : item.condition === "GOOD"
                    ? "badge-good"
                    : "badge-worn";


        return `

            <div class="data-card">

                <div class="data-card-top">

                    <div class="data-icon">

                        ${
            item.category === "BOOKS"
                ? "📚"
                : "👕"
        }

                    </div>

                    <span class="badge ${categoryClass}">
                        ${item.category}
                    </span>

                </div>


                <h3>
                    Donation #${item.id}
                </h3>


                <p>
                    <strong>Condition:</strong>

                    <span class="badge ${conditionClass}">
                        ${item.condition}
                    </span>
                </p>


                <p>
                    <strong>Donor:</strong>
                    ${escapeHtml(donorName)}
                </p>


                <p>
                    <strong>Drive:</strong>
                    ${escapeHtml(driveName)}
                </p>


                <div class="crud-actions">

                    <button
                        class="edit-btn"
                        onclick='editItem(${JSON.stringify(item)})'>

                        ✏ Edit

                    </button>


                    <button
                        class="delete-btn"
                        onclick="deleteItem(${item.id})">

                        🗑 Delete

                    </button>

                </div>

            </div>

        `;

    }).join("");

}


/* =========================================================
   RECIPIENT CRUD
   ========================================================= */

async function saveRecipient(event) {

    event.preventDefault();


    const id =
        document.getElementById("editRecipientId").value;


    const body = {

        name:
        document.getElementById("recipientName").value,

        address:
        document.getElementById("recipientAddress").value

    };


    try {

        if (id) {

            await apiRequest(
                `${API.recipients}/${id}`,
                {
                    method: "PUT",
                    body: JSON.stringify(body)
                }
            );


            showToast(
                "Recipient updated successfully!",
                "success"
            );

        } else {

            await apiRequest(
                API.recipients,
                {
                    method: "POST",
                    body: JSON.stringify(body)
                }
            );


            showToast(
                "Recipient added successfully!",
                "success"
            );

        }


        resetRecipientForm();

        await loadAllData();

    } catch (error) {

        showToast(
            error.message,
            "error"
        );

    }

}


function editRecipient(recipient) {

    showPage("recipients");


    document.getElementById("editRecipientId").value =
        recipient.id;

    document.getElementById("recipientName").value =
        recipient.name;

    document.getElementById("recipientAddress").value =
        recipient.address;


    document.getElementById("recipientSubmitBtn")
        .textContent = "Update Recipient";


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


async function deleteRecipient(id) {

    openConfirmModal(
        "Delete Recipient?",
        "This recipient will be permanently removed.",
        async () => {

            try {

                await apiRequest(
                    `${API.recipients}/${id}`,
                    {
                        method: "DELETE"
                    }
                );


                showToast(
                    "Recipient deleted successfully.",
                    "success"
                );


                await loadAllData();

            } catch (error) {

                showToast(
                    error.message,
                    "error"
                );

            }

        }
    );

}


function resetRecipientForm() {

    document.getElementById("editRecipientId").value = "";

    document.getElementById("recipientName").value = "";

    document.getElementById("recipientAddress").value = "";

    document.getElementById("recipientSubmitBtn")
        .textContent = "Add Recipient";

}


function renderRecipients() {

    const container =
        document.getElementById("recipientsGrid");

    if (!container) return;


    if (recipients.length === 0) {

        container.innerHTML = emptyState(
            "♧",
            "No Recipients Yet",
            "Add someone who will receive donated items."
        );

        return;

    }


    container.innerHTML = recipients.map(recipient => {

        return `

            <div class="data-card">

                <div class="data-card-top">

                    <div class="data-icon">
                        ♧
                    </div>

                    <span class="badge badge-good">
                        #${recipient.id}
                    </span>

                </div>


                <h3>
                    ${escapeHtml(recipient.name)}
                </h3>


                <p>
                    <strong>Address:</strong>
                    ${escapeHtml(recipient.address)}
                </p>


                <div class="crud-actions">

                    <button
                        class="edit-btn"
                        onclick='editRecipient(${JSON.stringify(recipient)})'>

                        ✏ Edit

                    </button>


                    <button
                        class="delete-btn"
                        onclick="deleteRecipient(${recipient.id})">

                        🗑 Delete

                    </button>

                </div>

            </div>

        `;

    }).join("");

}


/* =========================================================
   DISTRIBUTION CRUD
   ========================================================= */

async function saveDistribution(event) {

    event.preventDefault();


    const id =
        document.getElementById("editDistributionId").value;


    const itemId =
        document.getElementById("distributionItem").value;

    const recipientId =
        document.getElementById("distributionRecipient").value;

    const distributedDate =
        document.getElementById("distributionDate").value;


    if (!itemId ||
        !recipientId ||
        !distributedDate) {

        showToast(
            "Please fill all distribution details.",
            "error"
        );

        return;

    }


    const body = {

        distributedDate: distributedDate

    };


    try {

        const url = id

            ? `${API.distributions}/${id}?itemId=${itemId}&recipientId=${recipientId}`

            : `${API.distributions}?itemId=${itemId}&recipientId=${recipientId}`;


        await apiRequest(
            url,
            {
                method: id ? "PUT" : "POST",
                body: JSON.stringify(body)
            }
        );


        showToast(
            id
                ? "Distribution updated successfully!"
                : "Distribution completed successfully!",
            "success"
        );


        resetDistributionForm();

        await loadAllData();

    } catch (error) {

        showToast(
            error.message,
            "error"
        );

    }

}


function editDistribution(distribution) {

    showPage("distributions");

    document.getElementById("editDistributionId").value =
        distribution.id;

    document.getElementById("distributionDate").value =
        distribution.distributedDate;

    if (distribution.item) {

        const itemSelect =
            document.getElementById("distributionItem");

        const itemId =
            String(distribution.item.id);

        // Check whether the current item is already in the dropdown
        const existingOption =
            [...itemSelect.options].find(
                option => option.value === itemId
            );

        // If not available, add the current distributed item
        if (!existingOption) {

            const item =
                items.find(
                    i => String(i.id) === itemId
                );

            if (item) {

                itemSelect.innerHTML += `
                    <option value="${item.id}">
                        #${item.id} -
                        ${item.category}
                        (${item.condition})
                    </option>
                `;

            }

        }

        // Select the current item
        itemSelect.value = itemId;

    }

    if (distribution.recipient) {

        document.getElementById("distributionRecipient").value =
            distribution.recipient.id;

    }

    document.getElementById("distributionSubmitBtn")
        .textContent = "Update Distribution";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


async function deleteDistribution(id) {

    openConfirmModal(
        "Delete Distribution?",
        "This distribution record will be permanently removed.",
        async () => {

            try {

                await apiRequest(
                    `${API.distributions}/${id}`,
                    {
                        method: "DELETE"
                    }
                );


                showToast(
                    "Distribution deleted successfully.",
                    "success"
                );


                await loadAllData();

            } catch (error) {

                showToast(
                    error.message,
                    "error"
                );

            }

        }
    );

}


function resetDistributionForm() {

    document.getElementById("editDistributionId").value = "";

    document.getElementById("distributionItem").value = "";

    document.getElementById("distributionRecipient").value = "";

    document.getElementById("distributionDate").value =
        getToday();


    document.getElementById("distributionSubmitBtn")
        .textContent = "Complete Distribution";

}


function renderDistributions() {

    const container =
        document.getElementById("distributionsGrid");

    if (!container) return;


    if (distributions.length === 0) {

        container.innerHTML = emptyState(
            "⇢",
            "No Distributions Yet",
            "Distributed items will appear here."
        );

        return;

    }


    container.innerHTML =
        distributions.map(distribution => {

            const item =
                distribution.item;

            const recipient =
                distribution.recipient;


            return `

                <div class="data-card">

                    <div class="data-card-top">

                        <div class="data-icon">
                            ⇢
                        </div>

                        <span class="badge badge-new">
                            COMPLETED
                        </span>

                    </div>


                    <h3>
                        Distribution #${distribution.id}
                    </h3>


                    <p>
                        <strong>Item:</strong>
                        #${item?.id || "-"}
                        ${item?.category || ""}
                    </p>


                    <p>
                        <strong>Recipient:</strong>
                        ${escapeHtml(
                recipient?.name || "Unknown"
            )}
                    </p>


                    <p>
                        <strong>Date:</strong>
                        ${formatDate(
                distribution.distributedDate
            )}
                    </p>


                    <div class="crud-actions">

                        <button
                            class="edit-btn"
                            onclick='editDistribution(${JSON.stringify(distribution)})'>

                            ✏ Edit

                        </button>


                        <button
                            class="delete-btn"
                            onclick="deleteDistribution(${distribution.id})">

                            🗑 Delete

                        </button>

                    </div>

                </div>

            `;

        }).join("");

}


/* =========================================================
   DROPDOWNS
   ========================================================= */

function populateDropdowns() {

    const driveSelect =
        document.getElementById("itemDrive");

    const donorSelect =
        document.getElementById("itemDonor");

    const itemSelect =
        document.getElementById("distributionItem");

    const recipientSelect =
        document.getElementById("distributionRecipient");


    if (driveSelect) {

        const current =
            driveSelect.value;

        driveSelect.innerHTML = `
            <option value="">
                Select drive
            </option>
        `;

        drives.forEach(drive => {

            driveSelect.innerHTML += `

                <option value="${drive.id}">
                    ${escapeHtml(drive.name)}
                </option>

            `;

        });

        driveSelect.value = current;

    }


    if (donorSelect) {

        const current =
            donorSelect.value;

        donorSelect.innerHTML = `
            <option value="">
                Select donor
            </option>
        `;

        donors.forEach(donor => {

            donorSelect.innerHTML += `

                <option value="${donor.id}">
                    ${escapeHtml(donor.name)}
                </option>

            `;

        });

        donorSelect.value = current;

    }


    if (itemSelect) {

        const current =
            itemSelect.value;

        itemSelect.innerHTML = `
            <option value="">
                Select item
            </option>
        `;


        items.forEach(item => {

            const alreadyDistributed =
                distributions.some(
                    d => d.item?.id === item.id
                );


            if (!alreadyDistributed) {

                itemSelect.innerHTML += `

                    <option value="${item.id}">
                        #${item.id} -
                        ${item.category}
                        (${item.condition})
                    </option>

                `;

            }

        });


        itemSelect.value = current;

    }


    if (recipientSelect) {

        const current =
            recipientSelect.value;

        recipientSelect.innerHTML = `
            <option value="">
                Select recipient
            </option>
        `;


        recipients.forEach(recipient => {

            recipientSelect.innerHTML += `

                <option value="${recipient.id}">
                    ${escapeHtml(recipient.name)}
                </option>

            `;

        });


        recipientSelect.value = current;

    }

}


/* =========================================================
   FORM SETUP
   ========================================================= */

function setupForms() {

    const driveForm =
        document.getElementById("driveFormElement");

    const donorForm =
        document.getElementById("donorForm");

    const itemForm =
        document.getElementById("itemForm");

    const recipientForm =
        document.getElementById("recipientForm");

    const distributionForm =
        document.getElementById("distributionForm");


    if (driveForm) {
        driveForm.addEventListener(
            "submit",
            saveDrive
        );
    }


    if (donorForm) {
        donorForm.addEventListener(
            "submit",
            saveDonor
        );
    }


    if (itemForm) {
        itemForm.addEventListener(
            "submit",
            saveItem
        );
    }


    if (recipientForm) {
        recipientForm.addEventListener(
            "submit",
            saveRecipient
        );
    }


    if (distributionForm) {
        distributionForm.addEventListener(
            "submit",
            saveDistribution
        );
    }

}


/* =========================================================
   DELETE CONFIRMATION MODAL
   ========================================================= */

function openConfirmModal(
    title,
    message,
    callback
) {

    const overlay =
        document.getElementById("modalOverlay");

    const modalTitle =
        document.getElementById("modalTitle");

    const modalMessage =
        document.getElementById("modalMessage");

    const confirmButton =
        document.getElementById("modalConfirmBtn");


    modalTitle.textContent = title;

    modalMessage.textContent = message;

    deleteCallback = callback;


    confirmButton.onclick = async () => {

        closeModal();

        if (deleteCallback) {

            await deleteCallback();

            deleteCallback = null;

        }

    };


    overlay.classList.remove("hidden");

}


function closeModal() {

    document
        .getElementById("modalOverlay")
        .classList.add("hidden");

    deleteCallback = null;

}


/* =========================================================
   DRIVE FORM
   ========================================================= */

function setToday() {

    const today = getToday();


    const dateInput =
        document.getElementById("distributionDate");

    if (dateInput) {

        dateInput.value = today;

    }

}


function getToday() {

    const date = new Date();

    return date.toISOString().split("T")[0];

}


/* =========================================================
   HELPERS
   ========================================================= */

function formatDate(date) {

    if (!date) return "-";


    const d =
        new Date(date + "T00:00:00");


    return d.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


function getInitial(name) {

    if (!name) return "?";

    return name
        .trim()
        .charAt(0)
        .toUpperCase();

}


function escapeHtml(value) {

    if (value === null ||
        value === undefined) {

        return "";

    }


    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================================
   EMPTY STATES
   ========================================================= */

function emptyState(
    icon,
    title,
    message
) {

    return `

        <div class="empty-state">

            <div class="empty-state-icon">
                ${icon}
            </div>

            <h3>
                ${title}
            </h3>

            <p>
                ${message}
            </p>

        </div>

    `;

}


function emptySmall(message) {

    return `

        <div style="
            padding:25px;
            text-align:center;
            color:#8b889c;
            font-size:12px;
        ">

            ${message}

        </div>

    `;

}


/* =========================================================
   TOAST
   ========================================================= */

function showToast(
    message,
    type = "success"
) {

    let container =
        document.querySelector(".toast-container");


    if (!container) {

        container =
            document.createElement("div");

        container.className =
            "toast-container";

        document.body.appendChild(container);

    }


    const toast =
        document.createElement("div");

    toast.className =
        `toast ${type}`;


    toast.textContent = message;


    container.appendChild(toast);


    setTimeout(() => {

        toast.style.opacity = "0";

        toast.style.transform =
            "translateX(20px)";

        setTimeout(() => {

            toast.remove();

        }, 250);

    }, 3000);

}