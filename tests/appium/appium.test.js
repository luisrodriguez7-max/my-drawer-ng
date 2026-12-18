const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { remote } = require('webdriverio');

let driver;

before(async () => {
    driver = await remote({
        hostname: '127.0.0.1',
        port: 4723,
        path: '/',
        capabilities: {
            platformName: 'Android',
            'appium:automationName': 'UiAutomator2',
            'appium:deviceName': 'Pixel_2_API_30',
            'appium:appPackage': 'org.nativescript.mydrawerng',
            'appium:appActivity': '.MainActivity',
            'appium:noReset': true
        }
    });
});

test('Debe abrir la aplicación NativeScript', async () => {
    const currentPackage = await driver.getCurrentPackage();

    console.log('Aplicación abierta:', currentPackage);

    assert.strictEqual(
        currentPackage,
        'org.nativescript.mydrawerng'
    );
});

after(async () => {
    if (driver) {
        await driver.deleteSession();
    }
});