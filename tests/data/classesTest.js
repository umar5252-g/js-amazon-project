import { Appliance, Clothing, Product } from "../../data/products.js";

describe("Test Suite for Clases", () => {
  beforeEach(() => {
    spyOn(localStorage, "setItem");
  });
  it("Product, Clothing and Appliance classes test ", () => {
    const object1 = [
      {
        id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
        image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
        name: "Adults Plain Cotton T-Shirt - 2 Pack",
        rating: {
          stars: 4.5,
          count: 56,
        },
        priceCents: 799,
        keywords: ["tshirts", "apparel", "mens"],
        type: "clothing",
        sizeChartLink: "images/clothing-size-chart.png",
      },
      {
        id: "54e0eccd-8f36-462b-b68a-8182611d9add",
        image: "images/products/black-2-slot-toaster.jpg",
        name: "2 Slot Toaster - Black",
        rating: {
          stars: 5,
          count: 2197,
        },
        priceCents: 1899,
        keywords: ["toaster", "kitchen", "appliances"],
        type: "appliance",
        instructionsLink: "images/appliance-instructions.png",
        warrantyLink: "images/appliance-warranty.png",
      },
    ].map((productDetails) => {
      if (productDetails.type === "clothing") {
        return new Clothing(productDetails);
      } else if (productDetails.type === "appliance") {
        return new Appliance(productDetails);
      }
      return new Product(productDetails);
    });
    expect(object1[0].type).toEqual("clothing");
    expect(object1[1].type).toEqual("appliance");
    expect(object1[0].extraInfoHtml()).toContain(`<div>
    <a href ="${object1[0].sizeChartLink}" target="_blank" >View Size Chart</a>
    </div>`);
  });
});

console.log("hello ");
