import { HealthController } from "./health.controller.js";


describe("HealthController", () => {
    it("Should return health check ok", () => {
        const controller = new HealthController();

        const result = controller.check();

        expect(result.status).toBe("ok");
        expect(result.uptimeInSeconds).toBeGreaterThanOrEqual(0);
    })
})