declare module "allure-mocha/runtime" {
  export const allure: {
    epic(name: string): void;
    feature(name: string): void;
    story(name: string): void;
    severity(level: string): void;
    parameter(name: string, value: string): void;
    description(description: string): void;
    tag(tag: string): void;
    step<T>(name: string, body: () => T | Promise<T>): Promise<T>;
    attachment(name: string, content: Buffer | string, type: string): void;
  };
}

