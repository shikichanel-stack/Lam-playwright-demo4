import test, { expect } from "@playwright/test"
import { RegisterPage } from "../page/registerPage"

test.describe('Register test case', () => {

    test('TC1: Register successfully', async ({page}) => {
        const registerPage = new RegisterPage(page)
        await page.goto(registerPage.url)
        await registerPage.register({
            name: "Lam Nguyen",
            email: `Lam${Date.now()}@gmail.con`,
            password: "123456",
            confirmPassword: "123456",
            phone: "0123456789",
            birthday: "01/01/2000",
            gender: 'male'

        })

        await page.waitForTimeout(5000)
        const isSuccess = await registerPage.isRegisterSuccess()
        expect(isSuccess).toBe(true)

    })

})