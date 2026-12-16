import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/enquiry";
import { whatsappLink } from "@/lib/site";

const base = {
  name: "Ravi Kumar",
  phone: "+91 98765 43210",
  email: "",
  interest: "Home buyer",
  project: "",
  message: "",
  sourcePage: "/",
  company: "",
};

describe("enquiry rules", () => {
  it("accepts a name and phone without an email", () => {
    expect(enquirySchema.safeParse(base).success).toBe(true);
  });
  it("rejects an enquiry without a usable phone number", () => {
    expect(enquirySchema.safeParse({ ...base, phone: "12" }).success).toBe(false);
  });
  it("rejects a malformed email when one is given", () => {
    expect(enquirySchema.safeParse({ ...base, email: "not-an-email" }).success).toBe(false);
  });
});

describe("whatsapp link", () => {
  it("opens a chat with the sales number and the prefilled message", () => {
    expect(whatsappLink("Hi there")).toBe("https://wa.me/919652936363?text=Hi%20there");
  });
});
