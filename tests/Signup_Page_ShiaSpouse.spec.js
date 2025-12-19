const { test, expect } = require('@playwright/test');

test.describe('ShiaSpouse – Signup Page UI & Validation Tests (No POM)', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://stg.shiaspouse.org/signup');
  });

  // Verify page title and logo
  test('Verify page title and logo', async ({ page }) => {
    await expect(page).toHaveTitle(/Shia Spouse/);
    const logo = page.locator('img[alt="Shia Spouse"]');
    await expect(logo).toBeVisible();
  });

  // Verify headings and static content
  test('Verify headings and static content', async ({ page }) => {
    await expect(page.getByText('Welcome To ShiaSpouse')).toBeVisible();
    await expect(page.getByText('Secure, reliable, confidential and respectful of your needs.')).toBeVisible();
    await expect(page.getByText('Create your User Profile')).toBeVisible();
  });

  // Verify input fields
  test('Verify all input fields are visible', async ({ page }) => {
    await expect(page.locator('#signup_firstName')).toBeVisible();
    await expect(page.locator('#signup_middleName')).toBeVisible();
    await expect(page.locator('#signup_lastName')).toBeVisible();
    await expect(page.locator('#signup_profileName')).toBeVisible();
    await expect(page.locator('#signup_dateOfBirth')).toBeVisible();
    await expect(page.locator("input[placeholder='Phone Number*']")).toBeVisible();
    await expect(page.locator('#signup_email')).toBeVisible();
    await expect(page.locator('#signup_password')).toBeVisible();
    await expect(page.locator('#signup_confirmPassword')).toBeVisible();
  });

  // Verify dropdown fields
  test('Verify dropdown fields are visible', async ({ page }) => {
    await expect(page.locator('#signup_isConvertedShia')).toBeVisible();
    await expect(page.locator('#signup_gender')).toBeVisible();
    await expect(page.locator('#signup_shiaIthnaAshari')).toBeVisible();
  });

  // Verify checkboxes
  test('Verify checkboxes are visible', async ({ page }) => {
    await expect(page.getByRole('checkbox', { name: /By submitting you agree/ })).toBeVisible();
    await expect(page.getByRole('checkbox', { name: /Surely Allah does not guide/ })).toBeVisible();
    await expect(page.getByRole('checkbox', { name: /I believe in: La ilaha/ })).toBeVisible();
  });

  // Verify buttons and links
  test('Verify buttons, links, and external options', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Sign Up' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Google' })).toBeVisible();
    await expect(page.getByText('Login')).toBeVisible();
    await expect(page.getByText('Contact Us')).toBeVisible();
  });

  // Verify required field validations
  test('Verify required field validations', async ({ page }) => {
    await page.getByRole('button', { name: 'Sign Up' }).click();
    await expect(page.getByText('Please enter your first name')).toBeVisible();
    await expect(page.getByText('Please input your email')).toBeVisible();
    await expect(page.getByText('Please input your password')).toBeVisible();
  });

  // Verify password mismatch validation
  test('Verify password mismatch validation', async ({ page }) => {
    await page.locator('#signup_password').fill('Password123!');
    await page.locator('#signup_confirmPassword').fill('Password321!');
    await page.getByRole('button', { name: 'Sign Up' }).click();
    await expect(page.getByText('Passwords do not match')).toBeVisible();
  });

  // Verify checkbox mandatory validation
  test('Verify checkbox mandatory validation', async ({ page }) => {
    await page.locator('#signup_firstName').fill('Ali');
    await page.locator('#signup_lastName').fill('Raza');
    await page.locator('#signup_profileName').fill('AliRaza');
    await page.locator('#signup_email').fill('ali@test.com');
    await page.locator('#signup_password').fill('Password123!');
    await page.locator('#signup_confirmPassword').fill('Password123!');
    // Intentionally NOT selecting checkboxes
    await page.getByRole('button', { name: 'Sign Up' }).click();
    await expect(page.getByText('You must accept the information before proceeding')).toBeVisible();
  });

  // Verify dropdown options can be selected (fixed for custom dropdowns)
  test('Verify dropdown options can be selected', async ({ page }) => {
    // --- Converted Shia Dropdown ---
    const convertedShiaDropdown = page.locator('#signup_isConvertedShia');
    await convertedShiaDropdown.scrollIntoViewIfNeeded();
    await convertedShiaDropdown.hover();
    await convertedShiaDropdown.click({ force: true });
    const convertedShiaOptions = page.locator('#signup_isConvertedShia_list >> role=option');
    await convertedShiaOptions.first().waitFor({ state: 'visible' });
    await convertedShiaOptions.nth(1).click();

    // --- Gender Dropdown ---
    const genderDropdown = page.locator('#signup_gender');
    await genderDropdown.scrollIntoViewIfNeeded();
    await genderDropdown.hover();
    await genderDropdown.click({ force: true });
    const genderOptions = page.locator('#signup_gender_list >> role=option');
    await genderOptions.first().waitFor({ state: 'visible' });
    await genderOptions.nth(1).click();

    // --- Shia Ithna Ashari Dropdown ---
    const shiaDropdown = page.locator('#signup_shiaIthnaAshari');
    await shiaDropdown.scrollIntoViewIfNeeded();
    await shiaDropdown.hover();
    await shiaDropdown.click({ force: true });
    const shiaOptions = page.locator('#signup_shiaIthnaAshari_list >> role=option');
    await shiaOptions.first().waitFor({ state: 'visible' });
    await shiaOptions.nth(1).click();
  });

});
