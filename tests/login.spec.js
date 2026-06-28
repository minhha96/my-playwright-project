import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import users from '../test-data/users.json'; // Import dữ liệu người dùng

// Để sử dụng biến môi trường trong test, bạn cần đảm bảo Playwright đã được cấu hình
// để tải chúng (thường là trong playwright.config.js).
// Hoặc có thể truy cập process.env nếu dotenv đã được cài đặt và cấu hình.

test.describe('Login Functionality', () => {

  test('Đăng nhập thành công với standard_user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const standardUser = users.find(user => user.role === 'standard');

    await loginPage.goto();
    await loginPage.verifyLoginPageIsVisible();

    await loginPage.login(standardUser.username, standardUser.password);

    // Sau khi đăng nhập thành công, kiểm tra tiêu đề "Products"
    await expect(page.locator('.title')).toHaveText('Products');
    console.log('Đăng nhập thành công với standard_user và trang sản phẩm hiển thị.');
  });

  test('Đăng nhập thất bại với locked_out_user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const lockedOutUser = users.find(user => user.role === 'locked_out');

    await loginPage.goto();
    await loginPage.login(lockedOutUser.username, lockedOutUser.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(lockedOutUser.error_message);
    console.log('Đăng nhập thất bại với locked_out_user như mong đợi.');
  });

  test('Đăng nhập thất bại với thông tin không hợp lệ', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const invalidUser = users.find(user => user.role === 'invalid');

    await loginPage.goto();
    await loginPage.login(invalidUser.username, invalidUser.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(invalidUser.error_message);
    console.log('Đăng nhập thất bại với thông tin không hợp lệ như mong đợi.');
  });

  // Ví dụ sử dụng hàm helper (tùy chọn)
  test('Kiểm tra một chức năng nào đó sử dụng helper', async ({ page }) => {
    // import { generateRandomString } from '../utils/common-helpers';
    // const randomText = generateRandomString(10);
    // console.log(`Chuỗi ngẫu nhiên: ${randomText}`);
    // ... sử dụng randomText trong test của bạn
  });

});