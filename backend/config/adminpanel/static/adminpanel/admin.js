// =====================================================
// CSC COMPUTER EDUCATION - ADMIN DASHBOARD JAVASCRIPT
// =====================================================


// =====================================================
// API URLS
// =====================================================

const API_URL = "/api/courses/";
const GALLERY_API_URL = "/api/gallery/";
const INSTITUTE_API_URL = "/api/institute-details/";
const SOCIAL_LINKS_API_URL = "/api/social-links/";

// =====================================================
// CACHE
// =====================================================

let courseCache = {};
let galleryCache = {};


// =====================================================
// CSRF TOKEN
// =====================================================

function getCSRFToken() {
    const tokenElement =
        document.querySelector('[name="csrfmiddlewaretoken"]');

    return tokenElement ? tokenElement.value : "";
}


// =====================================================
// PAGE LOAD
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    loadCourses();
    loadGallery();
    loadInstituteDetails();
    loadSocialLinks();

    const socialLinksForm =
    document.getElementById("socialLinksForm");

if (socialLinksForm) {
    socialLinksForm.addEventListener("submit", function (e) {
        e.preventDefault();
        saveSocialLinks();
    });
}

    // ---------------------------------------------
    // COURSE FORM
    // ---------------------------------------------

    const courseForm = document.getElementById("courseForm");

    if (courseForm) {
        courseForm.addEventListener("submit", function (e) {
            e.preventDefault();
            saveCourse();
        });
    }


    // ---------------------------------------------
    // GALLERY FORM
    // ---------------------------------------------

    const galleryForm = document.getElementById("galleryForm");

    if (galleryForm) {
        galleryForm.addEventListener("submit", function (e) {
            e.preventDefault();
            saveGallery();
        });
    }

    // ---------------------------------------------
// INSTITUTE DETAILS FORM
// ---------------------------------------------

const instituteDetailsForm =
    document.getElementById("instituteDetailsForm");

if (instituteDetailsForm) {

    instituteDetailsForm.addEventListener("submit", function (e) {

        e.preventDefault();
        saveInstituteDetails();

    });

}




// -----------------------------------------------------
// SAVE / UPDATE INSTITUTE DETAILS
// -----------------------------------------------------

async function saveInstituteDetails() {

    const instituteId =
        document.getElementById("instituteDetailsId").value;

    const instituteName =
        document.getElementById("instituteName").value.trim();

    const tagline =
        document.getElementById("instituteTagline").value.trim();

    const address =
        document.getElementById("instituteAddress").value.trim();

    const phone =
        document.getElementById("institutePhone").value.trim();

    const email =
        document.getElementById("instituteEmail").value.trim();

    const description =
        document.getElementById("instituteDescription").value.trim();

    const establishedYear =
        document.getElementById("establishedYear").value;

    const website =
        document.getElementById("instituteWebsite").value.trim();

    const googleBusinessUrl =
        document.getElementById("googleBusinessUrl").value.trim();

    const isActive =
        document.getElementById("instituteIsActive").checked;

    const message =
        document.getElementById("instituteDetailsMessage");


    // -------------------------------------------------
    // VALIDATION
    // -------------------------------------------------

    if (!instituteName) {

        if (message) {

            message.textContent =
                "Institute name is required.";

            message.className =
                "form-message error";
        }

        return;
    }


    // -------------------------------------------------
    // DATA
    // -------------------------------------------------

    const data = {

        institute_name:
            instituteName,

        tagline:
            tagline,

        address:
            address,

        phone:
            phone,

        email:
            email,

        description:
            description,

        established_year:
            establishedYear
                ? Number(establishedYear)
                : null,

        website:
            website,

        google_business_url:
            googleBusinessUrl,

        is_active:
            isActive
    };


    try {

        let response;


        // ---------------------------------------------
        // UPDATE EXISTING RECORD
        // ---------------------------------------------

     if (instituteId) {

    response = await fetch(
    `${INSTITUTE_API_URL}${instituteId}/`,
    {
        method: "PUT",

                    headers: {

                        "Content-Type":
                            "application/json",

                        "X-CSRFToken":
                            getCSRFToken()
                    },

                    body:
                        JSON.stringify(data)
                }
            );

        }


        // ---------------------------------------------
        // CREATE NEW RECORD
        // ---------------------------------------------

        else {

            response = await fetch(
                INSTITUTE_API_URL,
                {
                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json",

                        "X-CSRFToken":
                            getCSRFToken()
                    },

                    body:
                        JSON.stringify(data)
                }
            );

        }


        // ---------------------------------------------
        // CHECK RESPONSE
        // ---------------------------------------------

        if (!response.ok) {

    const errorText =
        await response.text();

    console.error(
        "Institute Details save error:",
        response.status,
        errorText
    );

    throw new Error(
        "Failed to save institute details"
    );
}


        // ---------------------------------------------
        // SUCCESS MESSAGE
        // ---------------------------------------------

        if (message) {

            message.textContent =
                instituteId
                    ? "Institute details updated successfully."
                    : "Institute details saved successfully.";

            message.className =
                "form-message success";
        }


        // Reload data from API
        await loadInstituteDetails();


    } catch (error) {

        console.error(
            "Save institute details error:",
            error
        );


        if (message) {

            message.textContent =
                "Failed to save institute details.";

            message.className =
                "form-message error";
        }

    }
}

// =====================================================
// SAVE SOCIAL LINKS
// =====================================================

async function saveSocialLinks() {

    const socialLinksId =
        document.getElementById("socialLinksId").value;

    const facebookUrl =
        document.getElementById("facebookUrl").value.trim();

    const instagramUrl =
        document.getElementById("instagramUrl").value.trim();

    const youtubeUrl =
        document.getElementById("youtubeUrl").value.trim();

    const linkedinUrl =
        document.getElementById("linkedinUrl").value.trim();

    const whatsappUrl =
        document.getElementById("whatsappUrl").value.trim();

    const twitterUrl =
        document.getElementById("twitterUrl").value.trim();

    const isActive =
        document.getElementById("socialLinksIsActive").checked;

    const data = {
        facebook_url: facebookUrl,
        instagram_url: instagramUrl,
        youtube_url: youtubeUrl,
        linkedin_url: linkedinUrl,
        whatsapp_url: whatsappUrl,
        twitter_url: twitterUrl,
        is_active: isActive
    };

    try {

        let response;

        if (socialLinksId) {

            response = await fetch(
                SOCIAL_LINKS_API_URL,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRFToken": getCSRFToken()
                    },
                    body: JSON.stringify(data)
                }
            );

        } else {

            response = await fetch(
                SOCIAL_LINKS_API_URL,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRFToken": getCSRFToken()
                    },
                    body: JSON.stringify(data)
                }
            );
        }

        if (!response.ok) {

            const errorData = await response.json();

            console.error("Save error:", errorData);

            throw new Error("Failed to save social links");
        }

        const result = await response.json();

        document.getElementById("socialLinksId").value =
            result.id || socialLinksId;
            await loadSocialLinks();

        document.getElementById("socialLinksMessage").textContent =
            "Social links saved successfully.";

    } catch (error) {

        console.error("Error saving social links:", error);

        document.getElementById("socialLinksMessage").textContent =
            "Failed to save social links.";
    }
}

    // ---------------------------------------------
    // GALLERY IMAGE PREVIEW
    // ---------------------------------------------

    const galleryImage =
        document.getElementById("galleryImage");

    if (galleryImage) {

        galleryImage.addEventListener("change", function () {

            const file = this.files[0];

            if (!file) {
                return;
            }

            const preview =
                document.getElementById("galleryImagePreview");

            const previewImg =
                document.getElementById("galleryPreviewImg");

            if (preview && previewImg) {

                const reader = new FileReader();

                reader.onload = function (e) {

                    previewImg.src = e.target.result;
                    preview.style.display = "block";

                };

                reader.readAsDataURL(file);
            }
        });
    }

});

async function loadSocialLinks() {

    try {

        const response =
            await fetch(SOCIAL_LINKS_API_URL, {
                method: "GET",
                headers: {
                    "X-CSRFToken": getCSRFToken()
                }
            });

        if (!response.ok) {
            throw new Error("Failed to load social links");
        }

        const data =
            await response.json();

        if (!data) {
            return;
        }

        const setValue = (id, value) => {

            const element =
                document.getElementById(id);

            if (element) {
                element.value = value ?? "";
            }
        };

        const setChecked = (id, value) => {

            const element =
                document.getElementById(id);

            if (element) {
                element.checked = Boolean(value);
            }
        };

        setValue("socialLinksId", data.id);
        setValue("facebookUrl", data.facebook_url);
        setValue("instagramUrl", data.instagram_url);
        setValue("youtubeUrl", data.youtube_url);
        setValue("linkedinUrl", data.linkedin_url);
        setValue("whatsappUrl", data.whatsapp_url);
        setValue("twitterUrl", data.twitter_url);

        setChecked(
            "socialLinksIsActive",
            data.is_active ?? true
        );

    } catch (error) {

        console.error(
            "Error loading social links:",
            error
        );

    }
}


// =====================================================
// ===================== COURSES =======================
// =====================================================


// -----------------------------------------------------
// LOAD COURSES
// -----------------------------------------------------

async function loadCourses() {

    const tableBody =
        document.getElementById("courseTableBody");

    if (!tableBody) {
        return;
    }

    tableBody.innerHTML = `
        <tr>
            <td colspan="5" class="loading">
                Loading courses...
            </td>
        </tr>
    `;

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load courses");
        }

        const courses = await response.json();

        renderCourses(courses);

    } catch (error) {

        console.error("Load courses error:", error);

        tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="loading">
                    Failed to load courses.
                </td>
            </tr>
        `;
    }
}


// -----------------------------------------------------
// RENDER COURSES
// -----------------------------------------------------

function renderCourses(courses) {

    const tableBody =
        document.getElementById("courseTableBody");

    if (!tableBody) {
        return;
    }


    // Clear cache
    courseCache = {};


    // Course count
    const courseCount =
        document.getElementById("courseCount");

    const activeCourseCount =
        document.getElementById("activeCourseCount");


    if (courseCount) {
        courseCount.textContent = courses.length;
    }


    let activeCount = 0;


    if (!courses || courses.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="loading">
                    No courses found.
                </td>
            </tr>
        `;

        if (activeCourseCount) {
            activeCourseCount.textContent = "0";
        }

        return;
    }


    tableBody.innerHTML = "";


    courses.forEach(function (course) {

        // Save course in cache
        courseCache[course.id] = course;


        if (course.is_active) {
            activeCount++;
        }


        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                <strong>
                    ${escapeHTML(course.title || "")}
                </strong>

                <br>

                <small>
                    ${escapeHTML(course.short_description || "")}
                </small>
            </td>


            <td>
                ${escapeHTML(course.duration || "-")}
            </td>


            <td>
                ${escapeHTML(course.fee || "-")}
            </td>


            <td>

                ${
                    course.is_active

                    ? `<span class="status-active">
                            Active
                       </span>`

                    : `<span class="status-hidden">
                            Hidden
                       </span>`
                }

            </td>


            <td class="action-buttons">

                <!-- EDIT -->
                <button
                    type="button"
                    class="edit-btn"
                    onclick="editCourseById(${course.id})">

                    Edit

                </button>


                <!-- HIDE / SHOW -->
                <button
                    type="button"
                    class="toggle-btn"
                    onclick="toggleCourseStatus(
                        ${course.id},
                        ${course.is_active}
                    )">

                    ${course.is_active ? "Hide" : "Show"}

                </button>


                <!-- DELETE -->
                <button
                    type="button"
                    class="delete-btn"
                    onclick="deleteCourse(${course.id})">

                    Delete

                </button>

            </td>

        `;


        tableBody.appendChild(row);

    });


    if (activeCourseCount) {
        activeCourseCount.textContent = activeCount;
    }
}


// -----------------------------------------------------
// ESCAPE HTML
// -----------------------------------------------------

function escapeHTML(value) {

    if (value === null || value === undefined) {
        return "";
    }

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


// -----------------------------------------------------
// OPEN COURSE MODAL
// -----------------------------------------------------

function openCourseModal() {

    const modal =
        document.getElementById("courseModal");

    const form =
        document.getElementById("courseForm");


    if (form) {
        form.reset();
    }


    document.getElementById("courseId").value = "";

    document.getElementById("modalTitle").textContent =
        "Add Course";

    document.getElementById("isActive").checked = true;


    const message =
        document.getElementById("formMessage");

    if (message) {
        message.textContent = "";
        message.className = "form-message";
    }


    if (modal) {
        modal.classList.add("show");
    }
}


// -----------------------------------------------------
// CLOSE COURSE MODAL
// -----------------------------------------------------

function closeCourseModal() {

    const modal =
        document.getElementById("courseModal");

    if (modal) {
        modal.classList.remove("show");
    }
}


// -----------------------------------------------------
// EDIT COURSE BY ID
// -----------------------------------------------------

function editCourseById(id) {

    const course = courseCache[id];

    if (!course) {

        console.error(
            "Course not found in cache:",
            id
        );

        return;
    }


    editCourse(course);
}


// -----------------------------------------------------
// EDIT COURSE
// -----------------------------------------------------

function editCourse(course) {

    const modal =
        document.getElementById("courseModal");

    if (!modal) return;

    document.getElementById("courseId").value =
        course.id || "";

    document.getElementById("title").value =
        course.title || "";

    document.getElementById("courseName").value =
        course.course_name || "";

    document.getElementById("shortDescription").value =
        course.short_description || "";

    document.getElementById("benefits").value =
        course.benefits || "";

    document.getElementById("subjectsCovered").value =
        course.subjects_covered || "";

    document.getElementById("duration").value =
        course.duration || "";

    document.getElementById("fee").value =
        course.fee || "";

    document.getElementById("isActive").checked =
        Boolean(course.is_active);

    document.getElementById("modalTitle").textContent =
        "Edit Course";

    const message =
        document.getElementById("formMessage");

    if (message) {
        message.textContent = "";
        message.className = "form-message";
    }

    modal.classList.add("show");
}



// -----------------------------------------------------
// SAVE COURSE
// -----------------------------------------------------

async function saveCourse() {

    const courseId =
        document.getElementById("courseId").value;

    const title =
        document.getElementById("title").value.trim();

    const courseName =
        document.getElementById("courseName").value.trim();

    const shortDescription =
        document.getElementById("shortDescription").value.trim();

    const benefits =
        document.getElementById("benefits").value.trim();

    const subjectsCovered =
        document.getElementById("subjectsCovered").value.trim();

    const duration =
        document.getElementById("duration").value.trim();

    const fee =
        document.getElementById("fee").value.trim();

    const isActive =
        document.getElementById("isActive").checked;

    if (!title) {
        showCourseMessage("Course code is required.", "error");
        return;
    }

    const data = {
        title: title,
        course_name: courseName,
        short_description: shortDescription,
        benefits: benefits,
        subjects_covered: subjectsCovered,
        duration: duration,
        fee: fee,
        is_active: isActive
    };

    try {

        let response;

        if (courseId) {

            response = await fetch(
                `${API_URL}${courseId}/`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRFToken": getCSRFToken()
                    },
                    body: JSON.stringify(data)
                }
            );

        } else {

            response = await fetch(
                API_URL,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRFToken": getCSRFToken()
                    },
                    body: JSON.stringify(data)
                }
            );
        }

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Course save error:", errorData);
            throw new Error("Failed to save course");
        }

        showCourseMessage(
            "Course saved successfully!",
            "success"
        );

        await loadCourses();

        setTimeout(closeCourseModal, 700);

    } catch (error) {

        console.error("Save course error:", error);

        showCourseMessage(
            "Failed to save course.",
            "error"
        );
    }
}



// -----------------------------------------------------
// COURSE MESSAGE
// -----------------------------------------------------

function showCourseMessage(message, type) {

    const element =
        document.getElementById("formMessage");

    if (!element) {
        return;
    }

    element.textContent = message;

    element.className =
        `form-message ${type}`;
}


// -----------------------------------------------------
// HIDE / SHOW COURSE
// -----------------------------------------------------

async function toggleCourseStatus(
    id,
    currentStatus
) {

    const newStatus =
        !currentStatus;


    try {

        const response =
            await fetch(
                `${API_URL}${id}/`,
                {
                    method: "PATCH",

                    headers: {

                        "Content-Type":
                            "application/json",

                        "X-CSRFToken":
                            getCSRFToken()
                    },

                    body:
                        JSON.stringify({
                            is_active:
                                newStatus
                        })
                }
            );


        if (!response.ok) {
            throw new Error(
                "Failed to update status"
            );
        }


        await loadCourses();


    } catch (error) {

        console.error(
            "Toggle course error:",
            error
        );

        alert(
            "Failed to update course status."
        );
    }
}


// -----------------------------------------------------
// DELETE COURSE
// -----------------------------------------------------

async function deleteCourse(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this course?"
        );


    if (!confirmDelete) {
        return;
    }


    try {

        const response =
            await fetch(
                `${API_URL}${id}/`,
                {
                    method: "DELETE",

                    headers: {
                        "X-CSRFToken":
                            getCSRFToken()
                    }
                }
            );


        if (!response.ok) {
            throw new Error(
                "Failed to delete course"
            );
        }


        await loadCourses();


    } catch (error) {

        console.error(
            "Delete course error:",
            error
        );

        alert(
            "Failed to delete course."
        );
    }
}



// =====================================================
// ===================== GALLERY =======================
// =====================================================


// -----------------------------------------------------
// LOAD GALLERY
// -----------------------------------------------------

async function loadGallery() {

    const tableBody =
        document.getElementById(
            "galleryTableBody"
        );


    if (!tableBody) {
        return;
    }


    tableBody.innerHTML = `
        <tr>
            <td colspan="5" class="loading">
                Loading gallery...
            </td>
        </tr>
    `;


    try {

        const response =
            await fetch(
                GALLERY_API_URL
            );


        if (!response.ok) {
            throw new Error(
                "Failed to load gallery"
            );
        }


        const gallery =
            await response.json();


        renderGallery(gallery);


    } catch (error) {

        console.error(
            "Load gallery error:",
            error
        );


        tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="loading">
                    Failed to load gallery.
                </td>
            </tr>
        `;
    }
}


// -----------------------------------------------------
// RENDER GALLERY
// -----------------------------------------------------


function renderGallery(items) {

    const tableBody = document.getElementById("galleryTableBody");

    if (!tableBody) {
        return;
    }

    galleryCache = {};

    const galleryCount = document.getElementById("galleryCount");

    const activeGalleryCount = document.getElementById("activeGalleryCount");

    if (galleryCount) {
        galleryCount.textContent = items.length;
    }

    let activeCount = 0;

    if (!items || items.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="loading">
                    No gallery images found.
                </td>
            </tr>
        `;

        if (activeGalleryCount) {
            activeGalleryCount.textContent = "0";
        }

        return;
    }

    tableBody.innerHTML = "";

    items.forEach(function (item) {

        galleryCache[item.id] = item;

        if (item.is_active) {
            activeCount++;
        }

        const row = document.createElement("tr");

        row.innerHTML = `

            <td class="gallery-image-cell"></td>

            <td>
                ${escapeHTML(item.title || "")}
            </td>

            <td>
                ${escapeHTML(item.description || "")}
            </td>

            <td>
                ${
                    item.is_active
                    ? `
                        <span class="status-active">
                            Active
                        </span>
                    `
                    : `
                        <span class="status-hidden">
                            Hidden
                        </span>
                    `
                }
            </td>

            <td class="action-buttons">

                <button
                    type="button"
                    class="edit-btn"
                    onclick="editGalleryById(${item.id})">
                    Edit
                </button>

                <button
                    type="button"
                    class="toggle-btn"
                    onclick="toggleGalleryStatus(
                        ${item.id},
                        ${item.is_active}
                    )">
                    ${item.is_active ? "Hide" : "Show"}
                </button>

                <button
                    type="button"
                    class="delete-btn"
                    onclick="deleteGallery(${item.id})">
                    Delete
                </button>

            </td>
        `;

        // Safely render gallery image
        const imageCell = row.querySelector(".gallery-image-cell");

        if (item.image && imageCell) {

            try {

                const imageURL = new URL(
                    item.image,
                    window.location.origin
                );

                if (
                    imageURL.protocol === "http:" ||
                    imageURL.protocol === "https:"
                ) {

                    const img = document.createElement("img");

                    img.src = imageURL.href;
                    img.alt = item.title || "Gallery";

                    img.style.width = "80px";
                    img.style.height = "60px";
                    img.style.objectFit = "cover";
                    img.style.borderRadius = "6px";

                    imageCell.appendChild(img);

                } else {

                    imageCell.textContent = "No Image";

                }

            } catch (error) {

                imageCell.textContent = "No Image";

            }

        } else if (imageCell) {

            imageCell.textContent = "No Image";

        }

        tableBody.appendChild(row);

    });

    if (activeGalleryCount) {
        activeGalleryCount.textContent = activeCount;
    }
}


// -----------------------------------------------------
// OPEN GALLERY MODAL
// -----------------------------------------------------

function openGalleryModal() {

    console.log("OPEN GALLERY MODAL CLICKED");

    const modal = document.getElementById("galleryModal");

    if (!modal) {
        console.error("galleryModal not found");
        return;
    }

    const form = document.getElementById("galleryForm");

    if (form) {
        form.reset();
    }

    document.getElementById("galleryId").value = "";

    document.getElementById("galleryModalTitle").textContent =
        "Add Gallery Image";

    document.getElementById("galleryImagePreview").style.display = "none";

    document.getElementById("galleryPreviewImg").src = "";

    document.getElementById("galleryFormMessage").textContent = "";

    modal.classList.add("show");
}
// -----------------------------------------------------
// CLOSE GALLERY MODAL
// -----------------------------------------------------

function closeGalleryModal() {

    const modal =
        document.getElementById(
            "galleryModal"
        );


    if (modal) {

      modal.classList.remove("show");
    }
}


// -----------------------------------------------------
// EDIT GALLERY BY ID
// -----------------------------------------------------

function editGalleryById(id) {

    const item =
        galleryCache[id];


    if (!item) {

        console.error(
            "Gallery item not found:",
            id
        );

        return;
    }


    editGallery(item);
}


// -----------------------------------------------------
// EDIT GALLERY
// -----------------------------------------------------

function editGallery(item) {

    const modal =
        document.getElementById(
            "galleryModal"
        );


    if (!modal) {
        return;
    }


    document.getElementById(
        "galleryId"
    ).value =
        item.id || "";


    document.getElementById(
        "galleryTitle"
    ).value =
        item.title || "";


    document.getElementById(
        "galleryDescription"
    ).value =
        item.description || "";


    document.getElementById(
        "galleryIsActive"
    ).checked =
        Boolean(item.is_active);


    document.getElementById(
        "galleryModalTitle"
    ).textContent =
        "Edit Gallery Image";


    // Show existing image
    if (item.image) {

        const preview =
            document.getElementById(
                "galleryImagePreview"
            );


        const previewImg =
            document.getElementById(
                "galleryPreviewImg"
            );


        if (preview && previewImg) {

            previewImg.src =
                item.image;

            preview.style.display =
                "block";
        }
    }


    const message =
        document.getElementById(
            "galleryFormMessage"
        );


    if (message) {

        message.textContent =
            "";

        message.className =
            "form-message";
    }


    modal.classList.add("show");
}


// -----------------------------------------------------
// SAVE GALLERY
// -----------------------------------------------------

async function saveGallery() {

    const galleryId =
        document.getElementById(
            "galleryId"
        ).value;


    const title =
        document.getElementById(
            "galleryTitle"
        ).value.trim();


    const description =
        document.getElementById(
            "galleryDescription"
        ).value.trim();


    const imageInput =
        document.getElementById(
            "galleryImage"
        );


    const isActive =
        document.getElementById(
            "galleryIsActive"
        ).checked;


    const message =
        document.getElementById(
            "galleryFormMessage"
        );


    if (!title) {

        showGalleryMessage(
            "Gallery title is required.",
            "error"
        );

        return;
    }


    const formData =
        new FormData();


    formData.append(
        "title",
        title
    );


    formData.append(
        "description",
        description
    );


    formData.append(
        "is_active",
        isActive
    );


    // Only add image if user selected a new one
    if (
        imageInput &&
        imageInput.files.length > 0
    ) {

        formData.append(
            "image",
            imageInput.files[0]
        );
    }


    try {

        let response;


        // -----------------------------------------
        // EDIT GALLERY
        // -----------------------------------------

        if (galleryId) {

            response =
                await fetch(
                    `${GALLERY_API_URL}${galleryId}/`,
                    {
                        method: "PATCH",

                        headers: {
                            "X-CSRFToken":
                                getCSRFToken()
                        },

                        body:
                            formData
                    }
                );

        }

        // -----------------------------------------
        // ADD GALLERY
        // -----------------------------------------

        else {

            if (
                !imageInput ||
                imageInput.files.length === 0
            ) {

                showGalleryMessage(
                    "Please select an image.",
                    "error"
                );

                return;
            }


            response =
                await fetch(
                    GALLERY_API_URL,
                    {
                        method: "POST",

                        headers: {
                            "X-CSRFToken":
                                getCSRFToken()
                        },

                        body:
                            formData
                    }
                );
        }


if (!response.ok) {

    let errorData = {};

    try {
        const responseText = await response.text();
        errorData = JSON.parse(responseText);
    } catch (parseError) {
        console.error("Unable to parse gallery error response.");
    }

    console.error(
        "Gallery save error:",
        errorData
    );

    let errorMessage =
        "Failed to save gallery image. Please try again.";

    if (response.status === 413) {

        errorMessage =
            "Image size exceeds the server upload limit.";

    } else if (errorData.image) {

        const imageError = Array.isArray(errorData.image)
            ? errorData.image[0]
            : errorData.image;

        errorMessage =
            typeof imageError === "string"
                ? imageError
                : "Please upload a valid image.";

    } else if (errorData.title) {

        errorMessage = Array.isArray(errorData.title)
            ? errorData.title[0]
            : errorData.title;

    } else if (errorData.detail) {

        errorMessage = errorData.detail;
    }

    showGalleryMessage(
        errorMessage,
        "error"
    );

    return;
}



        if (message) {

            message.textContent =
                galleryId
                    ? "Gallery updated successfully."
                    : "Gallery image added successfully.";

            message.className =
                "form-message success";
        }


        await loadGallery();


        setTimeout(function () {

            closeGalleryModal();

        }, 700);


    } catch (error) {

        console.error(
            "Save gallery error:",
            error
        );


        showGalleryMessage(
            "Failed to save gallery image.",
            "error"
        );
    }
}


// -----------------------------------------------------
// GALLERY MESSAGE
// -----------------------------------------------------

function showGalleryMessage(
    message,
    type
) {

    const element =
        document.getElementById(
            "galleryFormMessage"
        );


    if (!element) {
        return;
    }


    element.textContent =
        message;


    element.className =
        `form-message ${type}`;
}


// -----------------------------------------------------
// HIDE / SHOW GALLERY
// -----------------------------------------------------

async function toggleGalleryStatus(
    id,
    currentStatus
) {

    const newStatus =
        !currentStatus;


    try {

        const response =
            await fetch(
                `${GALLERY_API_URL}${id}/`,
                {
                    method: "PATCH",

                    headers: {

                        "Content-Type":
                            "application/json",

                        "X-CSRFToken":
                            getCSRFToken()
                    },

                    body:
                        JSON.stringify({
                            is_active:
                                newStatus
                        })
                }
            );


        if (!response.ok) {
            throw new Error(
                "Failed to update gallery status"
            );
        }


        await loadGallery();


    } catch (error) {

        console.error(
            "Toggle gallery error:",
            error
        );


        alert(
            "Failed to update gallery status."
        );
    }
}


// -----------------------------------------------------
// DELETE GALLERY
// -----------------------------------------------------

async function deleteGallery(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this gallery image?"
        );


    if (!confirmDelete) {
        return;
    }


    try {

        const response =
            await fetch(
                `${GALLERY_API_URL}${id}/`,
                {
                    method: "DELETE",

                    headers: {
                        "X-CSRFToken":
                            getCSRFToken()
                    }
                }
            );


        if (!response.ok) {

            throw new Error(
                "Failed to delete gallery"
            );
        }


        await loadGallery();


    } catch (error) {

        console.error(
            "Delete gallery error:",
            error
        );


        alert(
            "Failed to delete gallery image."
        );
    }
}
// =====================================================
// ================ INSTITUTE DETAILS =================
// =====================================================


// -----------------------------------------------------
// LOAD INSTITUTE DETAILS
// -----------------------------------------------------

async function loadInstituteDetails() {

    try {

        const response = await fetch(INSTITUTE_API_URL);

        if (response.status === 404) {
            console.log("No institute details found.");
            return;
        }

        if (!response.ok) {
            throw new Error("Failed to load institute details");
        }

        const result = await response.json();

        console.log("Institute Details API:", result);

        // Handle array response
        const institute = Array.isArray(result)
            ? result[0]
            : result;

        if (!institute) {
            console.log("No institute details available.");
            return;
        }

        const setValue = (id, value) => {

            const element = document.getElementById(id);

            if (element) {
                element.value = value ?? "";
            }

        };

        setValue("instituteDetailsId", institute.id);
        setValue("instituteName", institute.institute_name);
        setValue("instituteTagline", institute.tagline);
        setValue("instituteAddress", institute.address);
        setValue("institutePhone", institute.phone);
        setValue("instituteEmail", institute.email);
        setValue("instituteDescription", institute.description);
        setValue("establishedYear", institute.established_year);
        setValue("instituteWebsite", institute.website);
        setValue("googleBusinessUrl", institute.google_business_url);

        const activeElement =
            document.getElementById("instituteIsActive");

        if (activeElement) {
            activeElement.checked = Boolean(institute.is_active);
        }

    } catch (error) {

        console.error("Load institute details error:", error);

    }
}


// =====================================================
// ENQUIRY FILTER + EXCEL EXPORT
// =====================================================
// =====================================================
// ENQUIRY FILTER + EXCEL EXPORT
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    const searchInput =
        document.getElementById("enquirySearch");

    const dateFilter =
        document.getElementById("enquiryDateFilter");

    const exportButton =
        document.getElementById("exportEnquiriesBtn");

    const tableBody =
        document.getElementById("enquiryTableBody");

    const noResults =
        document.getElementById("noSearchResults");


    // -------------------------------------------------
    // ONLY RUN ON ENQUIRIES PAGE
    // -------------------------------------------------

    if (
        !searchInput ||
        !dateFilter ||
        !tableBody
    ) {
        return;
    }


    // =================================================
    // FILTER ENQUIRIES
    // =================================================

    function filterEnquiries() {

        const searchValue =
            searchInput.value
                .toLowerCase()
                .trim();

        const selectedFilter =
            dateFilter.value;

        const rows =
            tableBody.querySelectorAll(
                "tr[data-id]"
            );

        let visibleCount = 0;


        // -------------------------------------------------
        // TODAY'S DATE
        // -------------------------------------------------

        const today =
            new Date();

        today.setHours(
            0,
            0,
            0,
            0
        );


        // -------------------------------------------------
        // CHECK EACH ENQUIRY ROW
        // -------------------------------------------------

        rows.forEach(function (row) {

            const name =
                row.dataset.name || "";

            const email =
                row.dataset.email || "";

            const phone =
                row.dataset.phone || "";

            const course =
                row.dataset.course || "";

            const rowDate =
                row.dataset.date || "";


            // ---------------------------------------------
            // SEARCH MATCH
            // ---------------------------------------------

            const matchesSearch =
                name.includes(searchValue) ||
                email.includes(searchValue) ||
                phone.includes(searchValue) ||
                course.includes(searchValue);


            // ---------------------------------------------
            // DATE MATCH
            // ---------------------------------------------

            let matchesDate = true;


            if (rowDate) {

                const enquiryDate =
                    new Date(
                        rowDate + "T00:00:00"
                    );


                // -----------------------------------------
                // TODAY
                // -----------------------------------------

                if (
                    selectedFilter === "today"
                ) {

                    matchesDate =
                        enquiryDate.getTime() ===
                        today.getTime();

                }


                // -----------------------------------------
                // YESTERDAY
                // -----------------------------------------

                else if (
                    selectedFilter === "yesterday"
                ) {

                    const yesterday =
                        new Date(today);

                    yesterday.setDate(
                        yesterday.getDate() - 1
                    );

                    matchesDate =
                        enquiryDate.getTime() ===
                        yesterday.getTime();

                }


                // -----------------------------------------
                // LAST 7 DAYS
                // -----------------------------------------

                else if (
                    selectedFilter === "week"
                ) {

                    const weekStart =
                        new Date(today);

                    weekStart.setDate(
                        weekStart.getDate() - 6
                    );

                    matchesDate =
                        enquiryDate >= weekStart &&
                        enquiryDate <= today;

                }


                // -----------------------------------------
                // LAST 30 DAYS
                // -----------------------------------------

                else if (
                    selectedFilter === "month"
                ) {

                    const monthStart =
                        new Date(today);

                    monthStart.setDate(
                        monthStart.getDate() - 29
                    );

                    matchesDate =
                        enquiryDate >= monthStart &&
                        enquiryDate <= today;

                }


                // -----------------------------------------
                // YEAR
                // -----------------------------------------

                else if (
                    selectedFilter.startsWith("year-")
                ) {

                    const selectedYear =
                        parseInt(
                            selectedFilter.replace(
                                "year-",
                                ""
                            )
                        );

                    matchesDate =
                        enquiryDate.getFullYear() ===
                        selectedYear;

                }

            }


            // ---------------------------------------------
            // SHOW / HIDE ROW
            // ---------------------------------------------

            if (
                matchesSearch &&
                matchesDate
            ) {

                row.style.display = "";

                visibleCount++;

            } else {

                row.style.display = "none";

            }

        });


        // ---------------------------------------------
        // NO RESULTS MESSAGE
        // ---------------------------------------------

        if (noResults) {

            noResults.style.display =
                visibleCount === 0
                    ? "block"
                    : "none";

        }

    }


    // =================================================
    // SEARCH EVENT
    // =================================================

    searchInput.addEventListener(
        "input",
        filterEnquiries
    );


    // =================================================
    // DATE FILTER EVENT
    // =================================================

    dateFilter.addEventListener(
        "change",
        filterEnquiries
    );


    // =================================================
    // EXCEL EXPORT
    // =================================================

    if (exportButton) {

        exportButton.addEventListener(
            "click",
            function () {

                const selectedFilter =
                    dateFilter.value || "all";

                const searchValue =
                    searchInput.value
                        .trim();


                let url =
                    "/admin-panel/api/enquiries/export/?filter="
                    +
                    encodeURIComponent(
                        selectedFilter
                    );


                // Send search value to backend

                if (searchValue) {

                    url +=
                        "&search="
                        +
                        encodeURIComponent(
                            searchValue
                        );

                }


                // Start Excel download

                window.location.href =
                    url;

            }
        );

    }


    // =================================================
    // INITIAL FILTER
    // =================================================

    filterEnquiries();

});



// ==========================================================
// DASHBOARD ANALYTICS CHARTS
// ==========================================================

document.addEventListener("DOMContentLoaded", function () {

    // ------------------------------------------------------
    // ENQUIRY TREND CHART
    // ------------------------------------------------------

    const enquiryChartDataElement =
        document.getElementById("enquiry-chart-data");

    const enquiryCanvas =
        document.getElementById("enquiryTrendChart");

    const enquiryFilterButtons =
        document.querySelectorAll(".chart-filter button[data-filter]");

    let enquiryChart = null;


    if (enquiryChartDataElement && enquiryCanvas && typeof Chart !== "undefined") {
let initialData = [];

try {

    const parsedData =
        JSON.parse(enquiryChartDataElement.textContent);

    if (
        !Array.isArray(parsedData) ||
        !parsedData.every(item =>
            item &&
            typeof item.label === "string" &&
            Number.isFinite(Number(item.count))
        )
    ) {
        throw new Error("Invalid enquiry chart data.");
    }

    initialData = parsedData;

} catch (error) {

    console.error(
        "Enquiry chart initial data error:",
        error
    );

}

        enquiryChart = new Chart(enquiryCanvas, {

            type: "line",

            data: {
                labels: initialData.map(item => item.label),

                datasets: [{
                    label: "Enquiries",

                    data: initialData.map(item => item.count),

                    borderColor: "#4f46e5",

                    backgroundColor: "rgba(79, 70, 229, 0.10)",

                    borderWidth: 3,

                    tension: 0.4,

                    fill: true,

                    pointRadius: 4,

                    pointHoverRadius: 7,

                    pointBackgroundColor: "#4f46e5",

                    pointBorderColor: "#ffffff",

                    pointBorderWidth: 2
                }]
            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                interaction: {
                    intersect: false,
                    mode: "index"
                },

                plugins: {

                    legend: {
                        display: false
                    },

                    tooltip: {
                        backgroundColor: "#1f2937",
                        padding: 12,
                        displayColors: false
                    }
                },

                scales: {

                    x: {
                        grid: {
                            display: false
                        }
                    },

                    y: {
                        beginAtZero: true,

                        ticks: {
                            precision: 0,
                            stepSize: 1
                        }
                    }
                }
            }
        });


        // --------------------------------------------------
        // LOAD FILTER DATA FROM API
        // --------------------------------------------------

        async function loadEnquiryAnalytics(filterType) {

            try {

                enquiryChartCanvasLoading(true);

                const apiURL =
                    enquiryCanvas.dataset.apiUrl;

                if (!apiURL) {
                    throw new Error("Analytics API URL is missing.");
                }

                const response = await fetch(
                    `${apiURL}?filter=${encodeURIComponent(filterType)}`,
                    {
                        method: "GET",
                        headers: {
                            "X-Requested-With": "XMLHttpRequest"
                        }
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        `Analytics API failed: ${response.status}`
                    );
                }

                const result = await response.json();

                const chartData =
                    result.enquiry_chart_data;

                if (!Array.isArray(chartData)) {
                    throw new Error("Invalid chart data.");
                }

                // Update existing chart
                enquiryChart.data.labels =
                    chartData.map(item => item.label);

                enquiryChart.data.datasets[0].data =
                    chartData.map(item => item.count);

                enquiryChart.update();

            } catch (error) {

                console.error(
                    "Enquiry analytics error:",
                    error
                );

            } finally {

                enquiryChartCanvasLoading(false);

            }
        }


        // --------------------------------------------------
        // CHART LOADING STATE
        // --------------------------------------------------

        function enquiryChartCanvasLoading(isLoading) {

            enquiryCanvas.style.opacity =
                isLoading ? "0.5" : "1";

        }


        // --------------------------------------------------
        // FILTER BUTTON EVENTS
        // --------------------------------------------------

        enquiryFilterButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const filterType =
                    button.dataset.filter;

                // Active button
                enquiryFilterButtons.forEach(function (btn) {

                    btn.classList.remove("active");

                });

                button.classList.add("active");

                // Load chart data
                loadEnquiryAnalytics(filterType);

            });

        });

    }


    // ------------------------------------------------------
    // COURSE-WISE ENQUIRY DOUGHNUT CHART
    // ------------------------------------------------------

    const courseChartDataElement =
        document.getElementById("course-enquiry-data");

    const courseCanvas =
        document.getElementById("courseEnquiryChart");

    const courseLegend =
        document.getElementById("courseEnquiryLegend");


    if (
        courseChartDataElement &&
        courseCanvas &&
        courseLegend &&
        typeof Chart !== "undefined"
    ) {

let courseData = [];

try {
    const parsedData =
        JSON.parse(courseChartDataElement.textContent);

    if (
        !Array.isArray(parsedData) ||
        !parsedData.every(item =>
            item &&
            typeof item.name === "string" &&
            item.name.trim().length > 0 &&
            Number.isFinite(Number(item.count)) &&
            Number(item.count) >= 0
        )
    ) {
        throw new Error("Invalid course chart data.");
    }

    courseData = parsedData;

} catch (error) {
    console.error(
        "Course-wise chart initial data error:",
        error
    );
}

        const courseLabels =
            courseData.map(item => item.name);

        const courseCounts =
            courseData.map(item => item.count);


        new Chart(courseCanvas, {

            type: "doughnut",

            data: {

                labels: courseLabels,

                datasets: [{
                    data: courseCounts,

                    backgroundColor: [
                        "#4f46e5",
                        "#06b6d4",
                        "#10b981",
                        "#f59e0b",
                        "#ec4899",
                        "#8b5cf6"
                    ],

                    borderWidth: 2,

                    borderColor: "#ffffff"
                }]
            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                cutout: "65%",

                plugins: {

                    legend: {
                        display: false
                    }
                }
            }
        });


        // --------------------------------------------------
        // CUSTOM LEGEND
        // --------------------------------------------------

        courseLegend.innerHTML = "";

        courseData.forEach(function (course, index) {

            const legendItem =
                document.createElement("div");

            legendItem.className =
                "course-legend-item";

            const name =
                document.createElement("span");

            name.className =
                "course-legend-name";

            name.textContent =
                course.name;

            const count =
                document.createElement("span");

            count.className =
                "course-legend-count";

            count.textContent =
                course.count;

            legendItem.appendChild(name);
            legendItem.appendChild(count);

            courseLegend.appendChild(legendItem);

        });

    }

});
