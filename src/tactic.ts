declare global {
  namespace Express {
    export interface User {}
    export interface Request {}
  }
}

export interface Profile {
  provider: string;
  id: string;
  displayName: string;
  username?: string | undefined;
  name?:
    | {
        familyName: string;
        givenName: string;
        middleName?: string | undefined;
      }
    | undefined;
  emails?:
    | Array<{
        value: string;
        type?: string | undefined;
      }>
    | undefined;
  photos?:
    | Array<{
        value: string;
      }>
    | undefined;
}

export interface TacticFailure {
  message?: string;
  [key: string]: any;
}

export class Tactic {
  /**
   * Creates an instance of `Tactic`.
   *
   * @constructor
   * @api public
   */
  constructor() {}
  name: string | undefined = undefined;

  /**
   * Authenticate request.
   *
   * This function must be overridden by subclasses.  In abstract form, it always
   * throws an exception.
   *
   * @param {Express.Request} req The request to authenticate.
   * @param {Object} [options] Tactic-specific options.
   * @api public
   */
  async authenticate(req: Express.Request, options?: any): Promise<any> {
    throw new Error("Tactic#authenticate must be overridden by subclass");
  }

  /**
   * Authenticate `user`, with optional `info`.
   *
   * Call this function to successfully authenticate a user.
   *
   * @param {Express.User} user An object supplied by the application after it has been given an opportunity to verify credentials.
   * @param {Object} [info] An optional argument containing additional user information. Useful for third-part authentication tactics to pass profile details.
   * @api public
   */
  async success(user: Express.User, info?: object) {
    throw new Error("Tactic#success must be initialized before it is called");
  }

  /**
   * Fail authentication with optional `challenge` and `status`, defaulting to 401.
   *
   * Call this function to fail an authentication attempt.
   *
   * @param {(TacticFailure|string|number)} [challenge] An optional challenge.
   * @param {number} [status=401] An optional HTTP status code, defaults to 401.
   * @api public
   */
  fail(challenge?: TacticFailure | string | number, status?: number) {
    throw new Error("Tactic#fail must be initialized before it is called");
  }

  /**
   * Redirect to `url` with optional `status`, defaulting to 302.
   *
   * Call this function to redirect the user (via their user agent) to a third-party website for authentication.
   *
   * @param {string} url The URL to redirect the user to.
   * @param {number} [status=302] An optional HTTP status code, defaults to 302.
   * @api public
   */
  redirect(url: string, status?: number) {
    throw new Error("Tactic#redirect must be initialized before it is called");
  }

  /**
   * Pass without making a success or fail decision.
   *
   * Under most circumstances, Tactics should not need to call this function. It exists primarily to allow previous authentication state to be restored, for example, from an HTTP session.
   *
   * @api public
   */
  pass() {
    throw new Error("Tactic#pass must be initialized before it is called");
  }

  /**
   * Internal error while performing authentication.
   *
   * Call this function when an internal error occurs during the authentication process; for example, if the user directory is not available.
   * @param {any} err An {@linkcode Error} representing the authentication error.
   * @api public
   */
  error(err: any) {
    throw new Error("Tactic#error must be initialized before it is called");
  }
}
