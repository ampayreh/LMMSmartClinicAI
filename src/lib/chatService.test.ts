import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const url = "https://jaktt3z2virt7iynn4mic5kh640pyfct.lambda-url.af-south-1.on.aws/";
const failures = {
  en: "The assistant is unavailable right now. Please contact our front desk on +256 741 008 049 (call or WhatsApp). For emergencies call +256 772 590 967.",
  lg: "Omuyambi tali ku mukutu kati. Tuukirira abakozi b'eddwaliro ku +256 741 008 049 (kuba oba WhatsApp). Ku bya mangu, kuba ku +256 772 590 967.",
};
beforeEach(() => { vi.resetModules(); sessionStorage.clear(); vi.stubEnv("VITE_CHAT_API_URL", ""); });
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe("chat transport", () => {
  it("POSTs only the last 10 messages, language and tab session ID to Lambda", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ reply: "**Hello**\n\n- Welcome" }) });
    vi.stubGlobal("fetch", fetchMock);
    const { getAIResponse } = await import("./chatService");
    const messages = Array.from({ length: 14 }, (_, i) => ({ role: "user" as const, content: `Message ${i}` }));
    expect(await getAIResponse(messages, "lg")).toBe("**Hello**\n\n- Welcome");
    const [target, options] = fetchMock.mock.calls[0];
    expect(target).toBe(url);
    expect(options.method).toBe("POST");
    expect(options.headers).toEqual({ "Content-Type": "application/json" });
    const body = JSON.parse(options.body);
    expect(body.messages).toEqual(messages.slice(4));
    expect(body.language).toBe("lg");
    expect(body.sessionId).toMatch(/^[0-9a-f-]{36}$/);
    await getAIResponse(messages, "en");
    expect(JSON.parse(fetchMock.mock.calls[1][1].body).sessionId).toBe(body.sessionId);
  });
  it("supports VITE_CHAT_API_URL overrides", async () => {
    vi.stubEnv("VITE_CHAT_API_URL", "https://example.test/chat");
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ reply: "Hello" }) }); vi.stubGlobal("fetch", fetchMock);
    const { getAIResponse } = await import("./chatService"); await getAIResponse([{ role: "user", content: "Hello" }]);
    expect(fetchMock.mock.calls[0][0]).toBe("https://example.test/chat");
  });
  it("keeps a UUID through reloads in a tab and generates a new one in fresh storage", async () => {
    let service = await import("./chatService"); const first = service.getSessionId();
    vi.resetModules(); service = await import("./chatService"); expect(service.getSessionId()).toBe(first);
    sessionStorage.clear(); vi.resetModules(); service = await import("./chatService"); expect(service.getSessionId()).not.toBe(first);
  });
  it("keeps an in-memory UUID when storage reads and writes throw", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("blocked"); });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("blocked"); });
    const { getSessionId } = await import("./chatService"); const id = getSessionId(); expect(id).toMatch(/^[0-9a-f-]{36}$/); expect(getSessionId()).toBe(id);
  });
  for (const language of ["en", "lg"] as const) {
    it(`returns only the specified ${language} failure message for network, HTTP, JSON and API errors`, async () => {
      const fetchMock = vi.fn().mockRejectedValueOnce(new Error("offline"))
        .mockResolvedValueOnce({ ok: false, status: 500 })
        .mockResolvedValueOnce({ ok: true, json: async () => { throw new Error("bad json"); } })
        .mockResolvedValueOnce({ ok: true, json: async () => ({ error: "unavailable", reply: "ignore" }) })
        .mockResolvedValueOnce({ ok: true, json: async () => ({ reply: "" }) });
      vi.stubGlobal("fetch", fetchMock); const { getAIResponse } = await import("./chatService");
      for (let i = 0; i < 5; i++) expect(await getAIResponse([{ role: "user", content: "Hi" }], language)).toBe(failures[language]);
    });
  }
});
