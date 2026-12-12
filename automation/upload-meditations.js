// Portfolio example: upload meditation audio files to an admin panel.
// Run with Node.js 20+ and Playwright installed:
//   node --env-file=.env upload-meditations.js
//
// Required environment variables are documented in .env.example.
// Use only an authorized test environment and synthetic test data.

const { chromium } = require('playwright');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');

const dataPath = process.env.MEDITATIONS_JSON || './data/meditations.json';
const adminUrl = process.env.ADMIN_URL;
const adminEmail = process.env.ADMIN_EMAIL;
const adminPassword = process.env.ADMIN_PASSWORD;
const courseEditPath = process.env.COURSE_EDIT_PATH;

function requireEnv(name, value) {
    // Stop before opening a browser if a required setting is missing.
    assert.ok(value, `Set ${name} in your .env file.`);
}

function loadMeditations(filePath) {
    // Read the JSON data file that contains title, description and audio URL.
    const absolutePath = path.resolve(filePath);
    assert.ok(fs.existsSync(absolutePath), `Data file not found: ${absolutePath}`);

    const data = JSON.parse(fs.readFileSync(absolutePath, 'utf8'));
    assert.ok(Array.isArray(data), 'The JSON file must contain an array.');

    // Validate each record before starting the upload workflow.
    data.forEach((item, index) => {
        assert.ok(item.title, `Record ${index + 1}: title is required.`);
        assert.ok(typeof item.description === 'string', `Record ${index + 1}: description is required.`);
        assert.ok(item.link, `Record ${index + 1}: audio URL is required.`);
    });

    return data;
}

async function downloadAudio(url, destination) {
    // Download the audio file and fail explicitly on an HTTP error.
    const response = await fetch(url);
    assert.ok(response.ok, `Audio download failed with HTTP ${response.status}: ${url}`);

    const content = Buffer.from(await response.arrayBuffer());
    assert.ok(content.length > 0, `Downloaded file is empty: ${url}`);

    fs.writeFileSync(destination, content);
}

(async () => {
    requireEnv('ADMIN_URL', adminUrl);
    requireEnv('ADMIN_EMAIL', adminEmail);
    requireEnv('ADMIN_PASSWORD', adminPassword);
    requireEnv('COURSE_EDIT_PATH', courseEditPath);

    const meditations = loadMeditations(dataPath);
    const browser = await chromium.launch({
        headless: true
    });

    // Keep temporary files outside the repository and remove them at the end.
    const tempDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-meditation-upload-'));

    try {
        const page = await browser.newPage();

        // Open the admin login page.
        await page.goto(new URL('/admin/login', adminUrl).toString());

        // Authenticate using credentials stored outside the source code.
        await page.getByRole('textbox', { name: 'Введите адрес эл. почты' }).fill(adminEmail);
        await page.getByRole('textbox', { name: 'Введите пароль' }).fill(adminPassword);
        await page.getByRole('button', { name: 'Войти' }).click();

        // Wait for navigation to complete; avoid a fixed sleep.
        await page.waitForLoadState('domcontentloaded');

        // Open the target course editor.
        await page.goto(new URL(courseEditPath, adminUrl).toString());
        await page.waitForLoadState('domcontentloaded');

        console.log(`Meditations to upload: ${meditations.length}`);

        for (const [index, meditation] of meditations.entries()) {
            console.log(`Uploading ${index + 1}/${meditations.length}: ${meditation.title}`);

            const filePath = path.join(tempDirectory, `meditation-${index + 1}.mp3`);

            try {
                // Open the create form.
                // NOTE: nth(5) preserves the selector from the original working script.
                // Replace it with a stable accessible name or data-testid when available.
                await page.getByRole('button').nth(5).click();

                const titleInput = page.getByRole('textbox', { name: 'Название' });
                await titleInput.waitFor({ state: 'visible' });

                // Download and attach the audio file.
                await downloadAudio(meditation.link, filePath);
                await page.getByLabel(
                    'Для загрузки нажмите на область или перетащите аудио с вашего компьютера'
                ).setInputFiles(filePath);

                // Fill the form fields.
                await titleInput.fill(meditation.title);
                await page.getByRole('textbox', { name: 'Описание' }).fill(meditation.description);

                // Save the record.
                await page.getByRole('button', { name: 'Сохранить' }).click();

                // Assert that the form closes after a successful save.
                // If the application uses another success indicator, replace this
                // postcondition with a locator for that indicator.
                await titleInput.waitFor({ state: 'hidden', timeout: 15000 });

                console.log(`Uploaded: ${meditation.title}`);
            } finally {
                // Remove the temporary audio file even if an upload fails.
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            }
        }

        console.log('Upload workflow completed.');
    } finally {
        // Always close the browser and remove the temporary directory.
        await browser.close();
        fs.rmSync(tempDirectory, { recursive: true, force: true });
    }
})().catch((error) => {
    console.error('Upload workflow failed:', error);
    process.exitCode = 1;
});
