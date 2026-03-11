import { test, Page } from "@playwright/test";

import UIElementActions from "../actions/UIElementActions";
import { describe } from "node:test";

export default class UIActions {
  private elementAction: UIElementActions;

  constructor(private page: Page) {
    this.elementAction = new UIElementActions(page);
  }

  /**
   * Returns page object
   * @returns
   */
  public getPage(): Page {
    return this.page;
  }

  /**
   * Sets the page
   * @param page
   */
  public setPage(page: Page) {
    this.page = page;
    this.elementAction = new UIElementActions(page);
  }

  /**
   * Close page 
   * @returns 
   */
  public closePage() {
    this.page.close();
  }

  /**
   * Returns the instance of UIElements actions
   * @param selector
   * @param description
   * @returns
   */
  public element(selector: string, description: string) {
    return this.elementAction.setElement(selector, description);
  }

  /**
   * Navigate to specified URL
   * @param URL
   * @param description
   */
  public async goto(URL: string, description: string) {
    await test.step(`Navigate to ${description}`, async () => {
      await this.page.goto(URL);
    });
  }

  /**
   * Navigate to previous URL
   * @param description
   */
  public async goBack(description: string) {
    await test.step(`Go to the previous ${description}`, async () => {
      await this.page.goBack();
    });
  }

  /**
   * Navigate to next URL
   * @param description
   */
  public async goForward(description: string) {
    await test.step(`Go to the next ${description}`, async () => {
      await this.page.goForward();
    });
  }

  /**
   * Page Refresh
   */
  public async pageRefresh() {
    await test.step(`Page Refresh`, async () => {
      await this.page.reload();
    });
  }

  /**
   * Press a key on web page
   * @param key
   * @param description
   */
  public async keyPress(key: string, description: string) {
    await test.step(`Pressing ${description}`, async () => {
      await this.page.keyboard.press(key);
    });
  }

  /**
   * Waits for the main frame navigation and returns the main resource response.
   */
  public async waitForNavigation() {
    await test.step(`Waiting for navigation`, async () => {
      await this.page.waitForNavigation();
    });
  }

  /**
   * Returns when the required load state has been reached.
   */
  public async waitForLoadState() {
    await test.step(`Waiting for load event`, async () => {
      await this.page.waitForLoadState();
    });
  }

  /**
   * Returns when the required dom content is in loaded state.
   */
  public async waitForDomContentLoaded() {
    await test.step(`Waiting for load event`, async () => {
      await this.page.waitForLoadState("domcontentloaded", { timeout: 5000 });
    });
  }

  /**
   * Gets the handle of the new window
   * @param selector
   * @param description
   */
  public async switchToNewWindow(
    selector: string,
    description: string,
  ): Promise<Page> {
    let [newPage] = [this.page];
    await test.step(`Opening  ${description} Window`, async () => {
      [newPage] = await Promise.all([
        this.page.context().waitForEvent("page"),
        await this.elementAction.setElement(selector, description).click(),
      ]);
      await newPage.waitForLoadState("domcontentloaded");
    });
    return newPage;
  }

}