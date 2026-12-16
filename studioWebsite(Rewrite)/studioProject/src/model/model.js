const pages = import.meta.glob("../pages/*.js");

// Shown when a page doesn't exist, or exists but has no content yet
function notFound()
{
    return `
    <main class="notFoundPage">
        <section class="center">
            <p class="sectionHeader">404 - Page Not Found</p>

            <p>This page doesn't exist yet, or it's still being built.</p>

            <a href="#home">← Back to Home</a>
        </section>
    </main>
    `;
}

export async function loadPage(pageID)
{
    const app = document.querySelector("#app");
    const path = `../pages/${pageID}.js`;

    if(!pages[path])
    {
        app.innerHTML = notFound();
        return;
    }

    const module = await pages[path]();
    const html = module.default();

    // Empty page files (like shop.js) get the 404 too
    app.innerHTML = html.trim() ? html : notFound();
}
