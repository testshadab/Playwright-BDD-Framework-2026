import { setWorldConstructor, World } from "@cucumber/cucumber";
import { chromium } from "playwright";
import config from "../../configs/config.js";

class BrowserType extends World {
  async init() {
    try {
      // Local execution
      this.browser = await chromium.launch({
        headless: config.browser.headless,
        slowMo: config.browser.slowMo,
        args: ['--start-maximized']
      });
      
      this.context = await this.browser.newContext({
        viewport: null, // Use full viewport
        timeout: config.browser.timeout,
      });
      
      this.page = await this.context.newPage();

      // Set default navigation and page timeouts
      await this.page.setDefaultNavigationTimeout(config.browser.timeout);
      await this.page.setDefaultTimeout(config.browser.timeout);
    } catch (error) {
      console.error("Failed to initialize browser:", error);
      throw error;
    }
  }

  async takeScreenshot(path) {
    if (this.page) {
      try {
        return await this.page.screenshot({
          path: path,
          fullPage: true,
        });
      } catch (error) {
        console.error("Failed to take screenshot:", error);
        return null;
      }
    }
    return null;
  }




async cleanup() {
  try {
      if (this.page) {
          try {
              await this.page.close().catch(err => console.log('Page close error:', err));
          } catch (error) {
              console.log('Ignoring page close error:', error);
          }
      }
      if (this.context) {
          try {
              await this.context.close().catch(err => console.log('Context close error:', err));
          } catch (error) {
              console.log('Ignoring context close error:', error);
          }
      }
      if (this.browser) {
          try {
              await this.browser.close().catch(err => console.log('Browser close error:', err));
          } catch (error) {
              console.log('Ignoring browser close error:', error);
          }
      }
  } catch (error) {
      console.error("Error during cleanup:", error);
  }
}
}

setWorldConstructor(BrowserType);
