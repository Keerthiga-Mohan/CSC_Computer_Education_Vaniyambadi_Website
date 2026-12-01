
document.addEventListener("DOMContentLoaded", function () {

    loadSocialLinks();

});


async function loadSocialLinks() {

    const container =
        document.getElementById("footerSocialLinks");

    if (!container) return;

    try {

        const response =
            await fetch("/api/social-links/");

        if (!response.ok) {

            container.innerHTML = "";
            return;

        }

        const data = await response.json();

        container.innerHTML = "";

        // Check Active Status
        if (data.is_active !== true) {
            return;
        }

        // Social Media Details
        const socialPlatforms = [

            {
                name: "Facebook",
                url: data.facebook_url,
                icon: "f"
            },

            {
                name: "Instagram",
                url: data.instagram_url,
                icon: "◎"
            },

            {
                name: "YouTube",
                url: data.youtube_url,
                icon: "▶"
            },

            {
                name: "LinkedIn",
                url: data.linkedin_url,
                icon: "in"
            },

            {
                name: "WhatsApp",
                url: data.whatsapp_url,
                icon: "✆"
            },

            {
                name: "X",
                url: data.twitter_url,
                icon: "𝕏"
            }

        ];


        socialPlatforms.forEach(platform => {

    if (!platform.url) return;

    try {

        const validUrl = new URL(platform.url);

        if (
            validUrl.protocol !== "https:" &&
            validUrl.protocol !== "http:"
        ) {
            return;
        }

        const link =
            document.createElement("a");

        link.href = validUrl.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        link.className = "social-link";

        link.setAttribute(
            "aria-label",
            platform.name
        );

        link.title = platform.name;


        /* Icon */

        const icon =
            document.createElement("span");

        icon.className = "social-icon";

        icon.textContent = platform.icon;


        /* Platform Name */

        const name =
            document.createElement("span");

        name.className = "social-name";

        name.textContent = platform.name;


        link.appendChild(icon);
        link.appendChild(name);

        container.appendChild(link);

    }

    catch (error) {

        console.warn(
            "Invalid URL:",
            platform.name
        );

    }

});

    }

    catch (error) {

        console.error(
            "Failed to load social links:",
            error
        );

    }

}
