import { PackagedProduct } from '@/types/product';

export const MOCK_PRODUCTS: PackagedProduct[] = [
  {
    "id": "PROD-001",
    "name": "Shree Annapurna Premium Basmati Rice (5 kg)",
    "category": "Grains & Pulses",
    "brand": "Shree Annapurna Agro",
    "packageType": "Woven Poly Pouch with Window",
    "barcode": "8901030829104",
    "imageUrl": "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80",
    "scenarioType": "compliant",
    "description": "A 5 kg consumer pack of aged long-grain basmati rice with all mandatory statutory declarations fully visible and compliant.",
    "testCaseRationale": "Benchmark golden test case demonstrating 100% compliant packaging with full manufacturer details, Unit Sale Price, and FSSAI license.",
    "defaultDeclarations": {
      "productName": {
        "key": "productName",
        "label": "Product Name",
        "value": "Shree Annapurna Traditional Aged Basmati Rice",
        "confidence": 99,
        "status": "detected",
        "category": "identity",
        "boundingBox": {
          "x": 10,
          "y": 8,
          "width": 80,
          "height": 12
        }
      },
      "commodityName": {
        "key": "commodityName",
        "label": "Generic Commodity Name",
        "value": "Basmati Rice (Raw Milled)",
        "confidence": 96,
        "status": "detected",
        "category": "identity",
        "boundingBox": {
          "x": 10,
          "y": 22,
          "width": 60,
          "height": 6
        }
      },
      "manufacturerName": {
        "key": "manufacturerName",
        "label": "Manufacturer Name",
        "value": "Annapurna Foods & Agro Mills Private Limited",
        "confidence": 98,
        "status": "detected",
        "category": "origin",
        "boundingBox": {
          "x": 10,
          "y": 65,
          "width": 75,
          "height": 5
        }
      },
      "manufacturerAddress": {
        "key": "manufacturerAddress",
        "label": "Manufacturer Physical Address",
        "value": "Plot No. 44-46, Industrial Focal Point, Phase-II, Karnal, Haryana - 132001, India",
        "confidence": 97,
        "status": "detected",
        "category": "origin",
        "boundingBox": {
          "x": 10,
          "y": 70,
          "width": 80,
          "height": 8
        }
      },
      "packerName": {
        "key": "packerName",
        "label": "Packer Name",
        "value": "Same as Manufacturer",
        "confidence": 95,
        "status": "detected",
        "category": "origin"
      },
      "packerAddress": {
        "key": "packerAddress",
        "label": "Packer Address",
        "value": "Same as Manufacturer",
        "confidence": 95,
        "status": "detected",
        "category": "origin"
      },
      "importerName": {
        "key": "importerName",
        "label": "Importer Name",
        "value": "N/A (Domestic Produce)",
        "confidence": 98,
        "status": "detected",
        "category": "origin"
      },
      "importerAddress": {
        "key": "importerAddress",
        "label": "Importer Address",
        "value": "N/A",
        "confidence": 98,
        "status": "detected",
        "category": "origin"
      },
      "countryOfOrigin": {
        "key": "countryOfOrigin",
        "label": "Country of Origin",
        "value": "India",
        "confidence": 99,
        "status": "detected",
        "category": "origin",
        "boundingBox": {
          "x": 10,
          "y": 78,
          "width": 35,
          "height": 4
        }
      },
      "netQuantity": {
        "key": "netQuantity",
        "label": "Net Quantity",
        "value": "5 kg",
        "confidence": 99,
        "status": "detected",
        "category": "quantity",
        "boundingBox": {
          "x": 70,
          "y": 22,
          "width": 22,
          "height": 8
        }
      },
      "netQuantityUnit": {
        "key": "netQuantityUnit",
        "label": "Quantity Unit",
        "value": "kg",
        "confidence": 99,
        "status": "detected",
        "category": "quantity"
      },
      "mrp": {
        "key": "mrp",
        "label": "Maximum Retail Price (MRP)",
        "value": "₹ 625.00",
        "confidence": 98,
        "status": "detected",
        "category": "pricing",
        "boundingBox": {
          "x": 55,
          "y": 40,
          "width": 38,
          "height": 8
        }
      },
      "mrpInclusiveTax": {
        "key": "mrpInclusiveTax",
        "label": "Tax Inclusivity Clause",
        "value": "Inclusive of all taxes",
        "confidence": 97,
        "status": "detected",
        "category": "pricing",
        "boundingBox": {
          "x": 55,
          "y": 48,
          "width": 38,
          "height": 4
        }
      },
      "unitSalePrice": {
        "key": "unitSalePrice",
        "label": "Unit Sale Price (USP)",
        "value": "₹ 125.00 / kg",
        "confidence": 96,
        "status": "detected",
        "category": "pricing",
        "boundingBox": {
          "x": 55,
          "y": 52,
          "width": 38,
          "height": 4
        }
      },
      "consumerCareName": {
        "key": "consumerCareName",
        "label": "Consumer Care Executive",
        "value": "Manager - Consumer Grievance Cell",
        "confidence": 94,
        "status": "detected",
        "category": "contact",
        "boundingBox": {
          "x": 10,
          "y": 84,
          "width": 75,
          "height": 4
        }
      },
      "consumerCarePhone": {
        "key": "consumerCarePhone",
        "label": "Customer Care Toll Free",
        "value": "1800-180-2442",
        "confidence": 97,
        "status": "detected",
        "category": "contact",
        "boundingBox": {
          "x": 10,
          "y": 88,
          "width": 40,
          "height": 4
        }
      },
      "consumerCareEmail": {
        "key": "consumerCareEmail",
        "label": "Customer Care Email",
        "value": "customercare@annapurna-agro.in",
        "confidence": 98,
        "status": "detected",
        "category": "contact",
        "boundingBox": {
          "x": 52,
          "y": 88,
          "width": 42,
          "height": 4
        }
      },
      "consumerCareAddress": {
        "key": "consumerCareAddress",
        "label": "Consumer Grievance Address",
        "value": "Plot No. 44-46, Industrial Focal Point, Karnal, Haryana - 132001",
        "confidence": 95,
        "status": "detected",
        "category": "contact"
      },
      "mfgMonthYear": {
        "key": "mfgMonthYear",
        "label": "Month & Year of Packing",
        "value": "07/2026",
        "confidence": 97,
        "status": "detected",
        "category": "dates",
        "boundingBox": {
          "x": 10,
          "y": 40,
          "width": 35,
          "height": 5
        }
      },
      "expiryDate": {
        "key": "expiryDate",
        "label": "Best Before / Expiry",
        "value": "Best before 24 months from packing",
        "confidence": 96,
        "status": "detected",
        "category": "dates",
        "boundingBox": {
          "x": 10,
          "y": 46,
          "width": 40,
          "height": 5
        }
      },
      "batchNumber": {
        "key": "batchNumber",
        "label": "Batch / Lot Number",
        "value": "B.No: BAS-2607-KNL",
        "confidence": 98,
        "status": "detected",
        "category": "regulatory",
        "boundingBox": {
          "x": 10,
          "y": 52,
          "width": 35,
          "height": 4
        }
      },
      "barcode": {
        "key": "barcode",
        "label": "EAN-13 Barcode",
        "value": "8901030829104",
        "confidence": 99,
        "status": "detected",
        "category": "regulatory",
        "boundingBox": {
          "x": 75,
          "y": 75,
          "width": 20,
          "height": 15
        }
      },
      "fssaiNumber": {
        "key": "fssaiNumber",
        "label": "FSSAI License Number",
        "value": "10019064001928",
        "confidence": 98,
        "status": "detected",
        "category": "regulatory",
        "boundingBox": {
          "x": 10,
          "y": 93,
          "width": 45,
          "height": 4
        }
      },
      "dimensions": {
        "key": "dimensions",
        "label": "Package Dimensions",
        "value": "38 cm x 24 cm x 8 cm",
        "confidence": 92,
        "status": "detected",
        "category": "quantity"
      },
      "fontHeightMm": {
        "key": "fontHeightMm",
        "label": "Estimated Font Height",
        "value": "4.5 mm",
        "confidence": 95,
        "status": "detected",
        "category": "regulatory"
      }
    }
  },
  {
    "id": "PROD-002",
    "name": "FreshHarvest Cold-Pressed Kachi Ghani Mustard Oil (1 L)",
    "category": "Edible Oils & Fats",
    "brand": "FreshHarvest Naturals",
    "packageType": "PET Bottle with Shrink Wrap Label",
    "barcode": "8902045199201",
    "imageUrl": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80",
    "scenarioType": "warnings",
    "description": "Cold pressed mustard oil bottle with minor warnings: customer care email partially blurred/low confidence, non-standard date abbreviation.",
    "testCaseRationale": "Demonstrates handling of uncertain fields, warning severity checks, and advisory recommendations without critical blockage.",
    "defaultDeclarations": {
      "productName": {
        "key": "productName",
        "label": "Product Name",
        "value": "FreshHarvest Pure Mustard Oil (Kachi Ghani)",
        "confidence": 95,
        "status": "detected",
        "category": "identity",
        "boundingBox": {
          "x": 15,
          "y": 10,
          "width": 70,
          "height": 10
        }
      },
      "commodityName": {
        "key": "commodityName",
        "label": "Generic Commodity Name",
        "value": "Mustard Oil (Unrefined)",
        "confidence": 92,
        "status": "detected",
        "category": "identity",
        "boundingBox": {
          "x": 15,
          "y": 22,
          "width": 50,
          "height": 5
        }
      },
      "manufacturerName": {
        "key": "manufacturerName",
        "label": "Manufacturer Name",
        "value": "FreshHarvest Agro Products LLP",
        "confidence": 94,
        "status": "detected",
        "category": "origin",
        "boundingBox": {
          "x": 15,
          "y": 60,
          "width": 70,
          "height": 5
        }
      },
      "manufacturerAddress": {
        "key": "manufacturerAddress",
        "label": "Manufacturer Physical Address",
        "value": "G-12, RIICO Industrial Area, Alwar, Rajasthan - 301001",
        "confidence": 91,
        "status": "detected",
        "category": "origin",
        "boundingBox": {
          "x": 15,
          "y": 66,
          "width": 75,
          "height": 6
        }
      },
      "packerName": {
        "key": "packerName",
        "label": "Packer Name",
        "value": "Same as Manufacturer",
        "confidence": 90,
        "status": "detected",
        "category": "origin"
      },
      "packerAddress": {
        "key": "packerAddress",
        "label": "Packer Address",
        "value": "Same as Manufacturer",
        "confidence": 90,
        "status": "detected",
        "category": "origin"
      },
      "importerName": {
        "key": "importerName",
        "label": "Importer Name",
        "value": "N/A",
        "confidence": 95,
        "status": "detected",
        "category": "origin"
      },
      "importerAddress": {
        "key": "importerAddress",
        "label": "Importer Address",
        "value": "N/A",
        "confidence": 95,
        "status": "detected",
        "category": "origin"
      },
      "countryOfOrigin": {
        "key": "countryOfOrigin",
        "label": "Country of Origin",
        "value": "India",
        "confidence": 96,
        "status": "detected",
        "category": "origin"
      },
      "netQuantity": {
        "key": "netQuantity",
        "label": "Net Quantity",
        "value": "1 L (910 g)",
        "confidence": 96,
        "status": "detected",
        "category": "quantity",
        "boundingBox": {
          "x": 65,
          "y": 22,
          "width": 25,
          "height": 6
        }
      },
      "netQuantityUnit": {
        "key": "netQuantityUnit",
        "label": "Quantity Unit",
        "value": "L",
        "confidence": 96,
        "status": "detected",
        "category": "quantity"
      },
      "mrp": {
        "key": "mrp",
        "label": "Maximum Retail Price (MRP)",
        "value": "₹ 195.00",
        "confidence": 97,
        "status": "detected",
        "category": "pricing",
        "boundingBox": {
          "x": 50,
          "y": 38,
          "width": 40,
          "height": 6
        }
      },
      "mrpInclusiveTax": {
        "key": "mrpInclusiveTax",
        "label": "Tax Inclusivity Clause",
        "value": "Incl. of all taxes",
        "confidence": 95,
        "status": "detected",
        "category": "pricing",
        "boundingBox": {
          "x": 50,
          "y": 45,
          "width": 40,
          "height": 4
        }
      },
      "unitSalePrice": {
        "key": "unitSalePrice",
        "label": "Unit Sale Price (USP)",
        "value": "₹ 0.195 / ml (₹ 195.00 / L)",
        "confidence": 93,
        "status": "detected",
        "category": "pricing",
        "boundingBox": {
          "x": 50,
          "y": 50,
          "width": 40,
          "height": 4
        }
      },
      "consumerCareName": {
        "key": "consumerCareName",
        "label": "Consumer Care",
        "value": "Customer Care Desk",
        "confidence": 88,
        "status": "detected",
        "category": "contact"
      },
      "consumerCarePhone": {
        "key": "consumerCarePhone",
        "label": "Customer Care Phone",
        "value": "+91-144-2883901",
        "confidence": 92,
        "status": "detected",
        "category": "contact",
        "boundingBox": {
          "x": 15,
          "y": 82,
          "width": 40,
          "height": 4
        }
      },
      "consumerCareEmail": {
        "key": "consumerCareEmail",
        "label": "Customer Care Email",
        "value": "support?fresh-harvest?in",
        "confidence": 48,
        "status": "uncertain",
        "category": "contact",
        "boundingBox": {
          "x": 55,
          "y": 82,
          "width": 40,
          "height": 4
        }
      },
      "consumerCareAddress": {
        "key": "consumerCareAddress",
        "label": "Consumer Care Address",
        "value": "G-12, RIICO Industrial Area, Alwar",
        "confidence": 85,
        "status": "detected",
        "category": "contact"
      },
      "mfgMonthYear": {
        "key": "mfgMonthYear",
        "label": "Month & Year of Packing",
        "value": "PKD: AUG-26",
        "confidence": 89,
        "status": "detected",
        "category": "dates",
        "boundingBox": {
          "x": 15,
          "y": 38,
          "width": 30,
          "height": 5
        }
      },
      "expiryDate": {
        "key": "expiryDate",
        "label": "Best Before",
        "value": "Best before 9 months from packaging",
        "confidence": 92,
        "status": "detected",
        "category": "dates",
        "boundingBox": {
          "x": 15,
          "y": 44,
          "width": 35,
          "height": 5
        }
      },
      "batchNumber": {
        "key": "batchNumber",
        "label": "Batch Number",
        "value": "LOT-MO-8821",
        "confidence": 94,
        "status": "detected",
        "category": "regulatory",
        "boundingBox": {
          "x": 15,
          "y": 50,
          "width": 30,
          "height": 4
        }
      },
      "barcode": {
        "key": "barcode",
        "label": "Barcode",
        "value": "8902045199201",
        "confidence": 98,
        "status": "detected",
        "category": "regulatory"
      },
      "fssaiNumber": {
        "key": "fssaiNumber",
        "label": "FSSAI License Number",
        "value": "12217032000412",
        "confidence": 96,
        "status": "detected",
        "category": "regulatory",
        "boundingBox": {
          "x": 15,
          "y": 90,
          "width": 45,
          "height": 4
        }
      },
      "dimensions": {
        "key": "dimensions",
        "label": "Dimensions",
        "value": "Height: 28cm, Dia: 8cm",
        "confidence": 88,
        "status": "detected",
        "category": "quantity"
      },
      "fontHeightMm": {
        "key": "fontHeightMm",
        "label": "Font Height",
        "value": "3.2 mm",
        "confidence": 90,
        "status": "detected",
        "category": "regulatory"
      }
    }
  },
  {
    "id": "PROD-003",
    "name": "CrispyBite Masala Potato Chips (150 g Pack)",
    "category": "Packaged Food & Snacks",
    "brand": "CrispyBite Snacks India",
    "packageType": "Metallic Foil Pillow Pouch",
    "barcode": "8903348102934",
    "imageUrl": "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80",
    "scenarioType": "critical",
    "description": "A 150g large family pack of potato chips missing mandatory Unit Sale Price (USP under 2022 rule) and lacking any consumer care email address.",
    "testCaseRationale": "Demonstrates critical statutory violations under GSR 779(E) (Unit Sale Price) and Rule 6(1)(n) resulting in non-compliant score and enforcement notice recommendation.",
    "defaultDeclarations": {
      "productName": {
        "key": "productName",
        "label": "Product Name",
        "value": "CrispyBite Masala Magic Potato Wafers",
        "confidence": 97,
        "status": "detected",
        "category": "identity",
        "boundingBox": {
          "x": 10,
          "y": 12,
          "width": 80,
          "height": 12
        }
      },
      "commodityName": {
        "key": "commodityName",
        "label": "Generic Commodity Name",
        "value": "Potato Chips",
        "confidence": 93,
        "status": "detected",
        "category": "identity",
        "boundingBox": {
          "x": 10,
          "y": 25,
          "width": 40,
          "height": 6
        }
      },
      "manufacturerName": {
        "key": "manufacturerName",
        "label": "Manufacturer Name",
        "value": "CrispyBite Food Products Corp.",
        "confidence": 95,
        "status": "detected",
        "category": "origin",
        "boundingBox": {
          "x": 10,
          "y": 65,
          "width": 75,
          "height": 5
        }
      },
      "manufacturerAddress": {
        "key": "manufacturerAddress",
        "label": "Manufacturer Physical Address",
        "value": "Sector 58, Kundli Industrial Area, Sonipat, Haryana",
        "confidence": 90,
        "status": "detected",
        "category": "origin",
        "boundingBox": {
          "x": 10,
          "y": 70,
          "width": 80,
          "height": 6
        }
      },
      "packerName": {
        "key": "packerName",
        "label": "Packer Name",
        "value": "Same as Manufacturer",
        "confidence": 92,
        "status": "detected",
        "category": "origin"
      },
      "packerAddress": {
        "key": "packerAddress",
        "label": "Packer Address",
        "value": "Same as Manufacturer",
        "confidence": 92,
        "status": "detected",
        "category": "origin"
      },
      "importerName": {
        "key": "importerName",
        "label": "Importer Name",
        "value": "N/A",
        "confidence": 98,
        "status": "detected",
        "category": "origin"
      },
      "importerAddress": {
        "key": "importerAddress",
        "label": "Importer Address",
        "value": "N/A",
        "confidence": 98,
        "status": "detected",
        "category": "origin"
      },
      "countryOfOrigin": {
        "key": "countryOfOrigin",
        "label": "Country of Origin",
        "value": "India",
        "confidence": 96,
        "status": "detected",
        "category": "origin"
      },
      "netQuantity": {
        "key": "netQuantity",
        "label": "Net Quantity",
        "value": "150 g",
        "confidence": 98,
        "status": "detected",
        "category": "quantity",
        "boundingBox": {
          "x": 65,
          "y": 25,
          "width": 25,
          "height": 6
        }
      },
      "netQuantityUnit": {
        "key": "netQuantityUnit",
        "label": "Quantity Unit",
        "value": "g",
        "confidence": 98,
        "status": "detected",
        "category": "quantity"
      },
      "mrp": {
        "key": "mrp",
        "label": "Maximum Retail Price (MRP)",
        "value": "₹ 50.00",
        "confidence": 98,
        "status": "detected",
        "category": "pricing",
        "boundingBox": {
          "x": 50,
          "y": 40,
          "width": 40,
          "height": 6
        }
      },
      "mrpInclusiveTax": {
        "key": "mrpInclusiveTax",
        "label": "Tax Inclusivity Clause",
        "value": "Incl. of all taxes",
        "confidence": 94,
        "status": "detected",
        "category": "pricing",
        "boundingBox": {
          "x": 50,
          "y": 46,
          "width": 40,
          "height": 4
        }
      },
      "unitSalePrice": {
        "key": "unitSalePrice",
        "label": "Unit Sale Price (USP)",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "pricing"
      },
      "consumerCareName": {
        "key": "consumerCareName",
        "label": "Consumer Care Executive",
        "value": "Customer Feedback Department",
        "confidence": 84,
        "status": "detected",
        "category": "contact"
      },
      "consumerCarePhone": {
        "key": "consumerCarePhone",
        "label": "Customer Care Phone",
        "value": "011-49928811",
        "confidence": 90,
        "status": "detected",
        "category": "contact",
        "boundingBox": {
          "x": 10,
          "y": 82,
          "width": 40,
          "height": 4
        }
      },
      "consumerCareEmail": {
        "key": "consumerCareEmail",
        "label": "Customer Care Email",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "contact"
      },
      "consumerCareAddress": {
        "key": "consumerCareAddress",
        "label": "Consumer Care Address",
        "value": "Sonipat, Haryana",
        "confidence": 80,
        "status": "detected",
        "category": "contact"
      },
      "mfgMonthYear": {
        "key": "mfgMonthYear",
        "label": "Month & Year of Packing",
        "value": "06/2026",
        "confidence": 95,
        "status": "detected",
        "category": "dates",
        "boundingBox": {
          "x": 10,
          "y": 40,
          "width": 35,
          "height": 5
        }
      },
      "expiryDate": {
        "key": "expiryDate",
        "label": "Best Before",
        "value": "Best before 4 months from packing",
        "confidence": 93,
        "status": "detected",
        "category": "dates",
        "boundingBox": {
          "x": 10,
          "y": 46,
          "width": 40,
          "height": 5
        }
      },
      "batchNumber": {
        "key": "batchNumber",
        "label": "Batch Number",
        "value": "LOT-CB-554",
        "confidence": 95,
        "status": "detected",
        "category": "regulatory",
        "boundingBox": {
          "x": 10,
          "y": 52,
          "width": 30,
          "height": 4
        }
      },
      "barcode": {
        "key": "barcode",
        "label": "Barcode",
        "value": "8903348102934",
        "confidence": 98,
        "status": "detected",
        "category": "regulatory"
      },
      "fssaiNumber": {
        "key": "fssaiNumber",
        "label": "FSSAI License Number",
        "value": "10018021003456",
        "confidence": 97,
        "status": "detected",
        "category": "regulatory",
        "boundingBox": {
          "x": 10,
          "y": 90,
          "width": 45,
          "height": 4
        }
      },
      "dimensions": {
        "key": "dimensions",
        "label": "Dimensions",
        "value": "22 cm x 16 cm",
        "confidence": 85,
        "status": "detected",
        "category": "quantity"
      },
      "fontHeightMm": {
        "key": "fontHeightMm",
        "label": "Font Height",
        "value": "2.5 mm",
        "confidence": 90,
        "status": "detected",
        "category": "regulatory"
      }
    }
  },
  {
    "id": "PROD-004",
    "name": "GlowSkin Korean Hydro Radiant Face Wash (100 ml)",
    "category": "Personal Care & Cosmetics",
    "brand": "GlowSkin Seoul",
    "packageType": "Squeeze Tube with Carton Box",
    "barcode": "8809456123091",
    "imageUrl": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    "scenarioType": "imported",
    "description": "An imported cosmetic face wash with foreign text on the primary tube, missing Indian Importer Registration details and lacking Country of Origin.",
    "testCaseRationale": "Evaluates statutory compliance on imported packaged commodities (Rule 6(1)(b)) requiring domestic importer name, address, and explicit Country of Origin.",
    "defaultDeclarations": {
      "productName": {
        "key": "productName",
        "label": "Product Name",
        "value": "GlowSkin Hydro Radiant Deep Cleanser",
        "confidence": 95,
        "status": "detected",
        "category": "identity",
        "boundingBox": {
          "x": 15,
          "y": 15,
          "width": 70,
          "height": 10
        }
      },
      "commodityName": {
        "key": "commodityName",
        "label": "Generic Commodity Name",
        "value": "Cosmetic Face Wash",
        "confidence": 90,
        "status": "detected",
        "category": "identity"
      },
      "manufacturerName": {
        "key": "manufacturerName",
        "label": "Foreign Manufacturer",
        "value": "K-Beauty Laboratories Inc., Gangnam-gu, Seoul",
        "confidence": 92,
        "status": "detected",
        "category": "origin",
        "boundingBox": {
          "x": 15,
          "y": 60,
          "width": 70,
          "height": 6
        }
      },
      "manufacturerAddress": {
        "key": "manufacturerAddress",
        "label": "Foreign Address",
        "value": "124 Teheran-ro, Seoul, Republic of Korea",
        "confidence": 90,
        "status": "detected",
        "category": "origin"
      },
      "packerName": {
        "key": "packerName",
        "label": "Packer Name",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "origin"
      },
      "packerAddress": {
        "key": "packerAddress",
        "label": "Packer Address",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "origin"
      },
      "importerName": {
        "key": "importerName",
        "label": "Indian Importer Name",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "origin"
      },
      "importerAddress": {
        "key": "importerAddress",
        "label": "Indian Importer Address",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "origin"
      },
      "countryOfOrigin": {
        "key": "countryOfOrigin",
        "label": "Country of Origin",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "origin"
      },
      "netQuantity": {
        "key": "netQuantity",
        "label": "Net Quantity",
        "value": "100 ml",
        "confidence": 97,
        "status": "detected",
        "category": "quantity",
        "boundingBox": {
          "x": 60,
          "y": 28,
          "width": 25,
          "height": 6
        }
      },
      "netQuantityUnit": {
        "key": "netQuantityUnit",
        "label": "Quantity Unit",
        "value": "ml",
        "confidence": 97,
        "status": "detected",
        "category": "quantity"
      },
      "mrp": {
        "key": "mrp",
        "label": "Maximum Retail Price (MRP)",
        "value": "₹ 899.00",
        "confidence": 92,
        "status": "detected",
        "category": "pricing",
        "boundingBox": {
          "x": 50,
          "y": 40,
          "width": 40,
          "height": 6
        }
      },
      "mrpInclusiveTax": {
        "key": "mrpInclusiveTax",
        "label": "Tax Inclusivity Clause",
        "value": "Overprinted sticker without tax declaration",
        "confidence": 70,
        "status": "uncertain",
        "category": "pricing"
      },
      "unitSalePrice": {
        "key": "unitSalePrice",
        "label": "Unit Sale Price (USP)",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "pricing"
      },
      "consumerCareName": {
        "key": "consumerCareName",
        "label": "Consumer Care",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "contact"
      },
      "consumerCarePhone": {
        "key": "consumerCarePhone",
        "label": "Customer Care Phone",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "contact"
      },
      "consumerCareEmail": {
        "key": "consumerCareEmail",
        "label": "Customer Care Email",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "contact"
      },
      "consumerCareAddress": {
        "key": "consumerCareAddress",
        "label": "Consumer Care Address",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "contact"
      },
      "mfgMonthYear": {
        "key": "mfgMonthYear",
        "label": "Month & Year of Import",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "dates"
      },
      "expiryDate": {
        "key": "expiryDate",
        "label": "Expiry Date",
        "value": "EXP 2027.12",
        "confidence": 88,
        "status": "detected",
        "category": "dates",
        "boundingBox": {
          "x": 15,
          "y": 45,
          "width": 30,
          "height": 5
        }
      },
      "batchNumber": {
        "key": "batchNumber",
        "label": "Batch Number",
        "value": "LOT: KR-0912",
        "confidence": 90,
        "status": "detected",
        "category": "regulatory"
      },
      "barcode": {
        "key": "barcode",
        "label": "Barcode",
        "value": "8809456123091",
        "confidence": 98,
        "status": "detected",
        "category": "regulatory"
      },
      "fssaiNumber": {
        "key": "fssaiNumber",
        "label": "FSSAI License",
        "value": "N/A (Cosmetic)",
        "confidence": 99,
        "status": "detected",
        "category": "regulatory"
      },
      "dimensions": {
        "key": "dimensions",
        "label": "Dimensions",
        "value": "15 cm x 5 cm x 3 cm",
        "confidence": 85,
        "status": "detected",
        "category": "quantity"
      },
      "fontHeightMm": {
        "key": "fontHeightMm",
        "label": "Font Height",
        "value": "1.2 mm (Below standard)",
        "confidence": 85,
        "status": "detected",
        "category": "regulatory"
      }
    }
  },
  {
    "id": "PROD-005",
    "name": "PowerMax Mega High-Protein Energy Bar (60 g)",
    "category": "Packaged Food & Snacks",
    "brand": "PowerMax Nutrition Labs",
    "packageType": "Foil Flow Wrap",
    "barcode": "8904561993812",
    "imageUrl": "https://images.unsplash.com/photo-1622484216788-b765ec160cf2?auto=format&fit=crop&w=800&q=80",
    "scenarioType": "high_risk",
    "description": "High-risk non-compliant protein bar displaying prohibited unit abbreviations (60 gms), missing complete physical address, and lacking batch/lot number.",
    "testCaseRationale": "High-risk test case triggering multiple statutory violations under Rule 12 (Schedule II illegal units), Rule 6(1)(a) incomplete address, and missing batch code.",
    "defaultDeclarations": {
      "productName": {
        "key": "productName",
        "label": "Product Name",
        "value": "PowerMax Ultra Whey Protein Crunch Bar",
        "confidence": 96,
        "status": "detected",
        "category": "identity",
        "boundingBox": {
          "x": 10,
          "y": 15,
          "width": 80,
          "height": 15
        }
      },
      "commodityName": {
        "key": "commodityName",
        "label": "Generic Commodity Name",
        "value": "Protein Bar / Confectionery",
        "confidence": 90,
        "status": "detected",
        "category": "identity"
      },
      "manufacturerName": {
        "key": "manufacturerName",
        "label": "Manufacturer Name",
        "value": "PowerMax Nutra Corp",
        "confidence": 92,
        "status": "detected",
        "category": "origin",
        "boundingBox": {
          "x": 10,
          "y": 65,
          "width": 60,
          "height": 6
        }
      },
      "manufacturerAddress": {
        "key": "manufacturerAddress",
        "label": "Manufacturer Physical Address",
        "value": "Mumbai, Maharashtra",
        "confidence": 88,
        "status": "uncertain",
        "category": "origin",
        "boundingBox": {
          "x": 10,
          "y": 72,
          "width": 45,
          "height": 5
        }
      },
      "packerName": {
        "key": "packerName",
        "label": "Packer Name",
        "value": "Same as Manufacturer",
        "confidence": 90,
        "status": "detected",
        "category": "origin"
      },
      "packerAddress": {
        "key": "packerAddress",
        "label": "Packer Address",
        "value": "Same as Manufacturer",
        "confidence": 90,
        "status": "detected",
        "category": "origin"
      },
      "importerName": {
        "key": "importerName",
        "label": "Importer Name",
        "value": "N/A",
        "confidence": 98,
        "status": "detected",
        "category": "origin"
      },
      "importerAddress": {
        "key": "importerAddress",
        "label": "Importer Address",
        "value": "N/A",
        "confidence": 98,
        "status": "detected",
        "category": "origin"
      },
      "countryOfOrigin": {
        "key": "countryOfOrigin",
        "label": "Country of Origin",
        "value": "India",
        "confidence": 95,
        "status": "detected",
        "category": "origin"
      },
      "netQuantity": {
        "key": "netQuantity",
        "label": "Net Quantity",
        "value": "60 gms",
        "confidence": 98,
        "status": "detected",
        "category": "quantity",
        "boundingBox": {
          "x": 65,
          "y": 30,
          "width": 25,
          "height": 8
        }
      },
      "netQuantityUnit": {
        "key": "netQuantityUnit",
        "label": "Quantity Unit",
        "value": "gms",
        "confidence": 98,
        "status": "detected",
        "category": "quantity"
      },
      "mrp": {
        "key": "mrp",
        "label": "Maximum Retail Price (MRP)",
        "value": "Rs. 120/-",
        "confidence": 94,
        "status": "detected",
        "category": "pricing",
        "boundingBox": {
          "x": 50,
          "y": 42,
          "width": 40,
          "height": 6
        }
      },
      "mrpInclusiveTax": {
        "key": "mrpInclusiveTax",
        "label": "Tax Inclusivity Clause",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "pricing"
      },
      "unitSalePrice": {
        "key": "unitSalePrice",
        "label": "Unit Sale Price (USP)",
        "value": "Exempt (<100g pack)",
        "confidence": 90,
        "status": "detected",
        "category": "pricing"
      },
      "consumerCareName": {
        "key": "consumerCareName",
        "label": "Consumer Care",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "contact"
      },
      "consumerCarePhone": {
        "key": "consumerCarePhone",
        "label": "Customer Care Phone",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "contact"
      },
      "consumerCareEmail": {
        "key": "consumerCareEmail",
        "label": "Customer Care Email",
        "value": "help@powermaxnutra.com",
        "confidence": 89,
        "status": "detected",
        "category": "contact",
        "boundingBox": {
          "x": 10,
          "y": 82,
          "width": 60,
          "height": 4
        }
      },
      "consumerCareAddress": {
        "key": "consumerCareAddress",
        "label": "Consumer Care Address",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "contact"
      },
      "mfgMonthYear": {
        "key": "mfgMonthYear",
        "label": "Month & Year of Packing",
        "value": "05/2026",
        "confidence": 94,
        "status": "detected",
        "category": "dates",
        "boundingBox": {
          "x": 10,
          "y": 42,
          "width": 35,
          "height": 5
        }
      },
      "expiryDate": {
        "key": "expiryDate",
        "label": "Best Before",
        "value": "Use within 6 months",
        "confidence": 91,
        "status": "detected",
        "category": "dates",
        "boundingBox": {
          "x": 10,
          "y": 48,
          "width": 35,
          "height": 5
        }
      },
      "batchNumber": {
        "key": "batchNumber",
        "label": "Batch Number",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "regulatory"
      },
      "barcode": {
        "key": "barcode",
        "label": "Barcode",
        "value": "8904561993812",
        "confidence": 98,
        "status": "detected",
        "category": "regulatory"
      },
      "fssaiNumber": {
        "key": "fssaiNumber",
        "label": "FSSAI License",
        "value": "",
        "confidence": 0,
        "status": "missing",
        "category": "regulatory"
      },
      "dimensions": {
        "key": "dimensions",
        "label": "Dimensions",
        "value": "14 cm x 4.5 cm x 1.8 cm",
        "confidence": 84,
        "status": "detected",
        "category": "quantity"
      },
      "fontHeightMm": {
        "key": "fontHeightMm",
        "label": "Font Height",
        "value": "1.4 mm",
        "confidence": 82,
        "status": "detected",
        "category": "regulatory"
      }
    }
  }
];
