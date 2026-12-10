import TextareaSequence from "../src/index";

jest.mock("quill/dist/quill.core.css", () => ({}));

describe("nightingale-textarea-sequence: editor", () => {
  let element: TextareaSequence;

  beforeEach(async () => {
    element = new TextareaSequence();
    document.body.append(element);
    await element.updateComplete;
  });

  afterEach(() => {
    element.remove();
  });

  test("creates the Quill editor", () => {
    expect(element.quill).not.toBeNull();
  });

  test("cleanUp removes invalid characters and adds a header", () => {
    element.quill?.setText("MLPG123LAL");
    element.cleanUp();
    expect(element.sequence?.trim()).toMatch(
      /^> Generated Header \[\d+\]\nMLPGLAL$/,
    );
  });

  test("checks the sequence after the text changes", () => {
    jest.useFakeTimers();
    try {
      const format = jest.spyOn(element, "format");
      element.quill?.setText("MLPG123LAL");
      jest.runAllTimers();
      expect(format).toHaveBeenCalled();
    } finally {
      jest.useRealTimers();
    }
  });
});
