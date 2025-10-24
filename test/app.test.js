import request from "supertest";
import app from "../index.js";

describe("tiny-node-api", () => {
  it("GET /health returns ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(typeof res.body.uptime).toBe("number");
  });

  it("GET /time returns timestamp", async () => {
    const res = await request(app).get("/time");
    expect(res.status).toBe(200);
    expect(typeof res.body.now).toBe("string");
  });

  it("POST /echo echoes JSON", async () => {
    const payload = { hello: "world" };
    const res = await request(app).post("/echo").send(payload);
    expect(res.status).toBe(200);
    expect(res.body.received).toEqual(payload);
    expect(res.body.method).toBe("POST");
  });

  it("GET /nope is 404", async () => {
    const res = await request(app).get("/nope");
    expect(res.status).toBe(404);
  });
});


