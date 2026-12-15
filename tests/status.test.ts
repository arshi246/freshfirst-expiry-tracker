import { describe, it, expect } from "@jest/globals";
import {
  getStatus,
  getDaysRemaining,
  getFoodStatus,
  mapBackendStatusToUI,
} from "../lib/status";

describe("Status Engine", () => {
  // Helper to create date strings in local timezone
  function getDateString(daysFromNow: number): string {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    
    // Format as YYYY-MM-DD in local timezone
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    
    return `${year}-${month}-${day}`;
  }

  describe("getStatus", () => {
    it("should return Expired for past dates", () => {
      const expiredDate = getDateString(-1);
      expect(getStatus(expiredDate)).toBe("Expired");
    });

    it("should return Expired for dates more than 1 day ago", () => {
      const expiredDate = getDateString(-5);
      expect(getStatus(expiredDate)).toBe("Expired");
    });

    it("should return Use Today for today", () => {
      const todayDate = getDateString(0);
      expect(getStatus(todayDate)).toBe("Use Today");
    });

    it("should return Use Soon for 1 day from now", () => {
      const tomorrowDate = getDateString(1);
      expect(getStatus(tomorrowDate)).toBe("Use Soon");
    });

    it("should return Use Soon for 3 days from now", () => {
      const threeDaysDate = getDateString(3);
      expect(getStatus(threeDaysDate)).toBe("Use Soon");
    });

    it("should return Fresh for 4 days from now", () => {
      const fourDaysDate = getDateString(4);
      expect(getStatus(fourDaysDate)).toBe("Fresh");
    });

    it("should return Fresh for dates more than 4 days away", () => {
      const futureDate = getDateString(10);
      expect(getStatus(futureDate)).toBe("Fresh");
    });
  });

  describe("getDaysRemaining", () => {
    it("should return negative number for expired dates", () => {
      const expiredDate = getDateString(-3);
      expect(getDaysRemaining(expiredDate)).toBe(-3);
    });

    it("should return 0 for today", () => {
      const todayDate = getDateString(0);
      expect(getDaysRemaining(todayDate)).toBe(0);
    });

    it("should return 1 for tomorrow", () => {
      const tomorrowDate = getDateString(1);
      expect(getDaysRemaining(tomorrowDate)).toBe(1);
    });

    it("should return 3 for 3 days from now", () => {
      const threeDaysDate = getDateString(3);
      expect(getDaysRemaining(threeDaysDate)).toBe(3);
    });

    it("should return correct days for future dates", () => {
      const futureDate = getDateString(7);
      expect(getDaysRemaining(futureDate)).toBe(7);
    });
  });

  describe("mapBackendStatusToUI", () => {
    it("should map Expired to expired", () => {
      expect(mapBackendStatusToUI("Expired")).toBe("expired");
    });

    it("should map Use Today and Use Soon to expiring", () => {
      expect(mapBackendStatusToUI("Use Today")).toBe("expiring");
      expect(mapBackendStatusToUI("Use Soon")).toBe("expiring");
    });

    it("should map Fresh to fresh", () => {
      expect(mapBackendStatusToUI("Fresh")).toBe("fresh");
    });
  });

  describe("getFoodStatus", () => {
    it("should return both status and days remaining", () => {
      const tomorrowDate = getDateString(1);
      const result = getFoodStatus(tomorrowDate);

      expect(result).toHaveProperty("status");
      expect(result).toHaveProperty("daysRemaining");
      expect(result.status).toBe("Use Soon");
      expect(result.daysRemaining).toBe(1);
    });

    it("should handle expired items correctly", () => {
      const expiredDate = getDateString(-2);
      const result = getFoodStatus(expiredDate);

      expect(result.status).toBe("Expired");
      expect(result.daysRemaining).toBe(-2);
    });

    it("should handle fresh items correctly", () => {
      const freshDate = getDateString(10);
      const result = getFoodStatus(freshDate);

      expect(result.status).toBe("Fresh");
      expect(result.daysRemaining).toBe(10);
    });
  });
});
