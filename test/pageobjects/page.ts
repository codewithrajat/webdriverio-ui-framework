import { browser } from '@wdio/globals';

/** Base class every page object extends. */
export default class Page {
  /** Opens a path relative to the configured baseUrl. */
  public open(path = '/'): Promise<string> {
    return browser.url(path);
  }
}
