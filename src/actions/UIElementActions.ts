import { test, Locator, Page } from "@playwright/test";
//import CommonConstants from "..//constants/CommonConstants";
import * as fs from "fs";

export default class UIElementActions {
   //protected locator: Locator;
  //protected description: string;
  //protected selector: string;

  constructor(private page: Page, locator: Locator, private description: String ,  private selector: String) { }
//constructor(private page: Page) { }
  /**
   * Returns the first locator
   * @param selector
   * @param description
   * @param locator
   * @returns
   */
  public getLocator(): Locator {
    return this.locator.first();
  }

  /**
   * Returns the all the locators
   * @returns
   */
  public getLocators(): Locator {
    return this.locator;
  }

  /**
   * Sets the locator using the selector * 
   * @param selector 
   * @param description
   * @returns
   */
  public setElement(selector: string, description: string): UIElementActions {
    this.selector = selector;
    this.locator = this.page.locator(this.selector);
    this.description = description;
    return this;
  }

  /**
   * Sets the locator with description
   * @param locator
   * @param description
   * @returns
   */
  public setLocator(locator: Locator, description: string): UIElementActions {
    this.locator = locator;
    this.description = description;
    return this;
  }

  /**
   * Click on element
   * @returns
   */
  public async click() {
    await test.step(`Clicking on ${this.description}`, async () => {
      await this.getLocator().click();
    });
    return this;
  }

  /**
   * Double click on element
   * @returns
   */
  public async doubleClick() {
    await test.step(`Double Clicking ${this.description}`, async () => {
      await this.getLocator().dblclick();
    });
    return this;
  }

  /**
   * scroll element into view, unless it is completely visible
   * @returns
   */
  public async scrollIntoView() {
    await test.step(`Scroll to element ${this.description}`, async () => {
      await this.getLocator().scrollIntoViewIfNeeded();
    });
    return this;
  }

  /**
   * Wait for element to be invisible
   * @returns
   */
  public async waitTillInvisible() {
    await test.step(`Waiting for ${this.description} to be invisible`, async () => {
      await this.getLocator().waitFor({ state: "hidden" });
    });
    return this;
  }

  /**
   * wait for element not to be present in DOM
   * @returns
   */
  public async waitTillDetached() {
    await test.step(`Wait for ${this.description} to be detached from DOM`, async () => {
      await this.getLocator().waitFor({ state: "detached" });
    });
    return this;
  }

  /**
   * wait for element to be visible
   * @param wait time for element is visible
   * @returns
   */
  public async waitTillVisible(sec: number) {
    await test.step(`Wait for ${this.description} to be visible in DOM`, async () => {
      await this.getLocator().waitFor({ state: "visible", timeout: sec * 1000 });
    });
    return this;
  }

  /**
   * wait for element to be attached to DOM
   * @returns
   */
  public async waitForPresent() {
    await test.step(`Wait for ${this.description} to attach to DOM`, async () => {
      await this.getLocator().waitFor({ state: "attached" });
    });
    return this;
  }

  /**
   * This method hovers over the element
   */
  public async hover() {
    await test.step(`Hovering on ${this.description}`, async () => {
      await this.getLocator().hover();
    });
    return this;
  }

}