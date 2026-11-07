import { describe, it, expect } from "vitest";
import { isTrackingParam, hasTrackingParams, cleanUrlTrackingParams } from "../url-cleaner";

describe("url-cleaner", () => {
  describe("isTrackingParam", () => {
    it("identifies common UTM parameters", () => {
      expect(isTrackingParam("utm_source")).toBe(true);
      expect(isTrackingParam("utm_medium")).toBe(true);
      expect(isTrackingParam("utm_campaign")).toBe(true);
      expect(isTrackingParam("UTM_CONTENT")).toBe(true);
    });

    it("identifies ad click IDs", () => {
      expect(isTrackingParam("fbclid")).toBe(true);
      expect(isTrackingParam("gclid")).toBe(true);
      expect(isTrackingParam("msclkid")).toBe(true);
      expect(isTrackingParam("twclid")).toBe(true);
      expect(isTrackingParam("ttclid")).toBe(true);
    });

    it("identifies social sharing trackers", () => {
      expect(isTrackingParam("si")).toBe(true);
      expect(isTrackingParam("ref_src")).toBe(true);
      expect(isTrackingParam("ref")).toBe(true);
    });

    it("does not flag legitimate parameters", () => {
      expect(isTrackingParam("page")).toBe(false);
      expect(isTrackingParam("q")).toBe(false);
      expect(isTrackingParam("productId")).toBe(false);
      expect(isTrackingParam("sort")).toBe(false);
    });
  });

  describe("hasTrackingParams", () => {
    it("returns true when URL contains tracking params", () => {
      expect(hasTrackingParams("https://example.com/page?utm_source=twitter")).toBe(true);
      expect(hasTrackingParams("example.com/path?fbclid=abc1234")).toBe(true);
    });

    it("returns false when URL does not contain tracking params", () => {
      expect(hasTrackingParams("https://example.com/page?q=search&page=2")).toBe(false);
      expect(hasTrackingParams("https://example.com/page")).toBe(false);
      expect(hasTrackingParams("not a url")).toBe(false);
    });
  });

  describe("cleanUrlTrackingParams", () => {
    it("strips UTM parameters while preserving legitimate queries", () => {
      const input = "https://example.com/shop?item=123&utm_source=newsletter&utm_medium=email&utm_campaign=winter";
      const result = cleanUrlTrackingParams(input);
      expect(result.hasTracking).toBe(true);
      expect(result.cleanedUrl).toBe("https://example.com/shop?item=123");
      expect(result.removedParams).toEqual(["utm_source", "utm_medium", "utm_campaign"]);
    });

    it("removes the query mark when all params are tracking params", () => {
      const input = "https://example.com/menu?utm_source=qr";
      const result = cleanUrlTrackingParams(input);
      expect(result.hasTracking).toBe(true);
      expect(result.cleanedUrl).toBe("https://example.com/menu");
      expect(result.removedParams).toEqual(["utm_source"]);
    });

    it("preserves URL hash fragments", () => {
      const input = "https://example.com/doc?utm_source=x#section-2";
      const result = cleanUrlTrackingParams(input);
      expect(result.hasTracking).toBe(true);
      expect(result.cleanedUrl).toBe("https://example.com/doc#section-2");
    });

    it("handles URLs without scheme protocol", () => {
      const input = "example.com/page?fbclid=IwAR123&category=shoes";
      const result = cleanUrlTrackingParams(input);
      expect(result.hasTracking).toBe(true);
      expect(result.cleanedUrl).toBe("example.com/page?category=shoes");
      expect(result.removedParams).toEqual(["fbclid"]);
    });

    it("handles naked domain with only tracking parameters without extra slash", () => {
      const input = "example.com?utm_source=qr";
      const result = cleanUrlTrackingParams(input);
      expect(result.hasTracking).toBe(true);
      expect(result.cleanedUrl).toBe("example.com");
    });

    it("returns as-is when no tracking params present", () => {
      const input = "https://example.com/article?page=1";
      const result = cleanUrlTrackingParams(input);
      expect(result.hasTracking).toBe(false);
      expect(result.cleanedUrl).toBe(input);
      expect(result.removedParams).toEqual([]);
    });

    it("handles empty or invalid inputs gracefully", () => {
      expect(cleanUrlTrackingParams("").hasTracking).toBe(false);
      expect(cleanUrlTrackingParams("invalid text without url").hasTracking).toBe(false);
    });
  });
});
