'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "hk-tenancy-guard",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "HK",
    "jurisdiction": "Hong Kong SAR (RVD / IRD — Cap. 7 Part IVA & Cap. 117)",
    "taxYear": 2026,
    "effectiveFrom": "2022-01-22",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-01",
    "authority": "Rating and Valuation Department (RVD) & Inland Revenue Department (IRD), HKSAR — Landlord and Tenant (Consolidation) Ordinance (Cap. 7, Part IVA) & Stamp Duty Ordinance (Cap. 117, First Schedule Head 1(2))",
    "officialUrl": "https://www.rvd.gov.hk/en/our_services/part_iva.html",
    "checkedAt": "2027-01-01",
    "timeZone": "Asia/Hong_Kong",
    "sources": [
      "Rating and Valuation Department (RVD Hong Kong) — Tenancy Control of Subdivided Units (Cap. 7 Part IVA) & Second Term Rent Calculator: max renewal rent change = min(RVD rental index % change, 10%), mandatory reduction if index is negative, 2-month security deposit cap, Form AR2 within 60 days.",
      "Hong Kong e-Legislation (Department of Justice) — Landlord and Tenant (Consolidation) Ordinance (Cap. 7), Part IVA (regulated 2+2 year SDU cycle).",
      "Inland Revenue Department (IRD Hong Kong) — Stamp Duty Ordinance (Cap. 117) First Schedule Head 1(2): lease rent base rounded up to every HK$100 (0.25% <=1 yr total rent, 0.50% >1-3 yrs yearly rent, 1.00% >3 yrs yearly rent), duty rounded up to nearest HK$1 (min HK$1) plus HK$5 counterpart."
    ],
    "exclusions": [
      "Does not cover commercial/non-domestic leases, rent-free period effective-rent averaging, premium/key-money stamp duty (Head 1(2)(a)), or Form CR109 late-filing penalty waivers.",
      "Cap. 7 Part IVA second-term rent control applies strictly to regulated subdivided unit (SDU) tenancies; general residential tenancies are shown for Cap. 117 stamp duty and 2+1 deposit reference."
    ],
    "assumptions": [
      "All HKD amounts use exact BigInt integer cents (HK$1.00 = 100 cents; zero IEEE-754 floats) with HALF_UP rounding to 2 decimal places for permitted renewal rent and CEIL rounding per Cap. 117 for stamp duty rent base (HK$100) and duty (HK$1).",
      "Standard Hong Kong tenancy stamp duty is typically split 50/50 between landlord and tenant by convention (plus HK$5 counterpart fee)."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "hk-tenancy-guard-2026",
      "from": "2022-01-22",
      "toExclusive": "2027-01-01",
      "paramsRef": "hk2026"
    }
  ],
  "format": {
    "currency": "HKD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "currentRentHkd",
      "type": "money",
      "min": "100",
      "max": "50000000",
      "default": "6000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "rvdIndexChangePct",
      "type": "decimal",
      "scale": 2,
      "signed": true,
      "min": "-10000",
      "max": "10000",
      "default": "6.50",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "tenancyType",
      "type": "enum",
      "options": [
        "sdu_part_iva",
        "general_residential"
      ],
      "default": "sdu_part_iva",
      "privacy": "private",
      "required": true
    },
    {
      "id": "leaseTermMonths",
      "type": "enum",
      "options": [
        "12",
        "24",
        "36",
        "48"
      ],
      "default": "24",
      "privacy": "private",
      "required": true
    },
    {
      "id": "depositMonths",
      "type": "enum",
      "options": [
        "1",
        "2",
        "3"
      ],
      "default": "2",
      "privacy": "private",
      "required": true
    },
    {
      "id": "advanceMonths",
      "type": "enum",
      "options": [
        "0",
        "1"
      ],
      "default": "1",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "hk2026": {
      "zero": "0",
      "two": "2",
      "twelve": "12",
      "fifty": "50",
      "hundred": "100",
      "counterpartFeeCents": "500",
      "capPctBps": "1000",
      "tenThousand": "10000",
      "validTenancyTable": {
        "sdu_part_iva": "1",
        "general_residential": "1"
      },
      "validTermTable": {
        "12": "1",
        "24": "1",
        "36": "1",
        "48": "1"
      },
      "termMonthsNumTable": {
        "12": "12",
        "24": "24",
        "36": "36",
        "48": "48"
      },
      "stampRateBpsTable": {
        "12": "25",
        "24": "50",
        "36": "50",
        "48": "100"
      },
      "validDepositTable": {
        "1": "1",
        "2": "1",
        "3": "1"
      },
      "depositMonthsNumTable": {
        "1": "1",
        "2": "2",
        "3": "3"
      },
      "validAdvanceTable": {
        "0": "1",
        "1": "1"
      },
      "advanceMonthsNumTable": {
        "0": "0",
        "1": "1"
      }
    }
  },
  "nodes": [
    {
      "id": "guardRent",
      "op": "round.clamp",
      "args": [
        "$in.currentRentHkd"
      ],
      "hardMin": "100",
      "hardMax": "50000000",
      "errorField": "currentRentHkd"
    },
    {
      "id": "guardRvdPct",
      "op": "round.clamp",
      "args": [
        "$in.rvdIndexChangePct"
      ],
      "hardMin": "-10000",
      "hardMax": "10000",
      "errorField": "rvdIndexChangePct"
    },
    {
      "id": "tenancyValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validTenancyTable",
        "$in.tenancyType"
      ]
    },
    {
      "id": "guardTenancy",
      "op": "round.clamp",
      "args": [
        "$n.tenancyValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "tenancyType"
    },
    {
      "id": "termValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validTermTable",
        "$in.leaseTermMonths"
      ]
    },
    {
      "id": "guardTerm",
      "op": "round.clamp",
      "args": [
        "$n.termValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "leaseTermMonths"
    },
    {
      "id": "depositValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validDepositTable",
        "$in.depositMonths"
      ]
    },
    {
      "id": "guardDeposit",
      "op": "round.clamp",
      "args": [
        "$n.depositValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "depositMonths"
    },
    {
      "id": "advanceValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validAdvanceTable",
        "$in.advanceMonths"
      ]
    },
    {
      "id": "guardAdvance",
      "op": "round.clamp",
      "args": [
        "$n.advanceValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "advanceMonths"
    },
    {
      "id": "maxAllowedPctBps",
      "op": "math.min",
      "requires": [
        "$n.guardTenancy",
        "$n.guardTerm",
        "$n.guardDeposit",
        "$n.guardAdvance"
      ],
      "args": [
        "$n.guardRvdPct",
        "$p.capPctBps"
      ]
    },
    {
      "id": "rentMultiplierBps",
      "op": "math.add",
      "args": [
        "$p.tenThousand",
        "$n.maxAllowedPctBps"
      ]
    },
    {
      "id": "maxNewRentHkd",
      "op": "math.mulDivRound",
      "rounding": "HALF_UP",
      "args": [
        "$n.guardRent",
        "$n.rentMultiplierBps",
        "$p.tenThousand"
      ]
    },
    {
      "id": "rentDeltaHkd",
      "op": "math.sub",
      "args": [
        "$n.maxNewRentHkd",
        "$n.guardRent"
      ]
    },
    {
      "id": "isCapHit",
      "op": "logic.gt",
      "args": [
        "$n.guardRvdPct",
        "$p.capPctBps"
      ]
    },
    {
      "id": "isMandatoryReduction",
      "op": "logic.lt",
      "args": [
        "$n.guardRvdPct",
        "$p.zero"
      ]
    },
    {
      "id": "sduDepositCapHkd",
      "op": "math.mul",
      "args": [
        "$n.guardRent",
        "$p.two"
      ]
    },
    {
      "id": "sduSecondTermDepositCapHkd",
      "op": "math.mul",
      "args": [
        "$n.maxNewRentHkd",
        "$p.two"
      ]
    },
    {
      "id": "depMonthsNum",
      "op": "lookup.exact",
      "args": [
        "$p.depositMonthsNumTable",
        "$in.depositMonths"
      ]
    },
    {
      "id": "advMonthsNum",
      "op": "lookup.exact",
      "args": [
        "$p.advanceMonthsNumTable",
        "$in.advanceMonths"
      ]
    },
    {
      "id": "depositAmountHkd",
      "op": "math.mul",
      "args": [
        "$n.guardRent",
        "$n.depMonthsNum"
      ]
    },
    {
      "id": "advanceRentHkd",
      "op": "math.mul",
      "args": [
        "$n.guardRent",
        "$n.advMonthsNum"
      ]
    },
    {
      "id": "upfrontCashHkd",
      "op": "math.add",
      "args": [
        "$n.depositAmountHkd",
        "$n.advanceRentHkd"
      ]
    },
    {
      "id": "isSduFlag",
      "op": "logic.eq",
      "args": [
        "$in.tenancyType",
        {
          "literal": "sdu_part_iva"
        }
      ]
    },
    {
      "id": "depGt2",
      "op": "logic.gt",
      "args": [
        "$n.depMonthsNum",
        "$p.two"
      ]
    },
    {
      "id": "depositExceedsSduCap",
      "op": "logic.and",
      "args": [
        "$n.isSduFlag",
        "$n.depGt2"
      ]
    },
    {
      "id": "termMonthsNum",
      "op": "lookup.exact",
      "args": [
        "$p.termMonthsNumTable",
        "$in.leaseTermMonths"
      ]
    },
    {
      "id": "stampDutyRateBpsRaw",
      "op": "lookup.exact",
      "args": [
        "$p.stampRateBpsTable",
        "$in.leaseTermMonths"
      ]
    },
    {
      "id": "stampDutyRateBps",
      "op": "math.add",
      "args": [
        "$n.stampDutyRateBpsRaw",
        "$p.zero"
      ]
    },
    {
      "id": "isLe1Year",
      "op": "logic.lte",
      "args": [
        "$n.termMonthsNum",
        "$p.twelve"
      ]
    },
    {
      "id": "totalLeaseRentHkd",
      "op": "math.mul",
      "args": [
        "$n.guardRent",
        "$n.termMonthsNum"
      ]
    },
    {
      "id": "yearlyRentHkd",
      "op": "math.mul",
      "args": [
        "$n.guardRent",
        "$p.twelve"
      ]
    },
    {
      "id": "stampDutyRentBaseRawHkd",
      "op": "logic.if",
      "args": [
        "$n.isLe1Year",
        "$n.totalLeaseRentHkd",
        "$n.yearlyRentHkd"
      ]
    },
    {
      "id": "stampBaseHundredUnits",
      "op": "math.divRound",
      "rounding": "CEIL",
      "args": [
        "$n.stampDutyRentBaseRawHkd",
        "$p.tenThousand"
      ]
    },
    {
      "id": "stampDutyRentBaseRoundedHkd",
      "op": "math.mul",
      "args": [
        "$n.stampBaseHundredUnits",
        "$p.tenThousand"
      ]
    },
    {
      "id": "stampDutyExactCents",
      "op": "math.mul",
      "args": [
        "$n.stampBaseHundredUnits",
        "$n.stampDutyRateBps"
      ]
    },
    {
      "id": "stampDutyBaseDollars",
      "op": "math.divRound",
      "rounding": "CEIL",
      "args": [
        "$n.stampDutyExactCents",
        "$p.hundred"
      ]
    },
    {
      "id": "stampDutyBaseRawCents",
      "op": "math.mul",
      "args": [
        "$n.stampDutyBaseDollars",
        "$p.hundred"
      ]
    },
    {
      "id": "stampDutyBaseHkd",
      "op": "math.max",
      "args": [
        "$p.hundred",
        "$n.stampDutyBaseRawCents"
      ]
    },
    {
      "id": "counterpartFeeHkd",
      "op": "math.add",
      "args": [
        "$p.counterpartFeeCents",
        "$p.zero"
      ]
    },
    {
      "id": "stampDutyTotalHkd",
      "op": "math.add",
      "args": [
        "$n.stampDutyBaseHkd",
        "$p.counterpartFeeCents"
      ]
    },
    {
      "id": "stampDutyHalfHkd",
      "op": "math.divRound",
      "rounding": "HALF_UP",
      "args": [
        "$n.stampDutyTotalHkd",
        "$p.two"
      ]
    },
    {
      "id": "totalMoveInWithHalfStampHkd",
      "op": "math.add",
      "args": [
        "$n.upfrontCashHkd",
        "$n.stampDutyHalfHkd"
      ]
    },
    {
      "id": "isRenewalRentZero",
      "op": "logic.eq",
      "args": [
        "$n.maxNewRentHkd",
        "$p.zero"
      ]
    },
    {
      "id": "renewalYearlyRentHkd",
      "op": "math.mul",
      "args": [
        "$n.maxNewRentHkd",
        "$p.twelve"
      ]
    },
    {
      "id": "renewalHundredUnits",
      "op": "math.divRound",
      "rounding": "CEIL",
      "args": [
        "$n.renewalYearlyRentHkd",
        "$p.tenThousand"
      ]
    },
    {
      "id": "renewalStampExactCents",
      "op": "math.mul",
      "args": [
        "$n.renewalHundredUnits",
        "$p.fifty"
      ]
    },
    {
      "id": "renewalStampDollars",
      "op": "math.divRound",
      "rounding": "CEIL",
      "args": [
        "$n.renewalStampExactCents",
        "$p.hundred"
      ]
    },
    {
      "id": "renewalStampBaseRawCents",
      "op": "math.mul",
      "args": [
        "$n.renewalStampDollars",
        "$p.hundred"
      ]
    },
    {
      "id": "renewalStampBaseMinCents",
      "op": "math.max",
      "args": [
        "$p.hundred",
        "$n.renewalStampBaseRawCents"
      ]
    },
    {
      "id": "renewalStampNonZeroTotalHkd",
      "op": "math.add",
      "args": [
        "$n.renewalStampBaseMinCents",
        "$p.counterpartFeeCents"
      ]
    },
    {
      "id": "renewalStampDutyTotalRaw",
      "op": "logic.if",
      "args": [
        "$n.isRenewalRentZero",
        "$p.zero",
        "$n.renewalStampNonZeroTotalHkd"
      ]
    },
    {
      "id": "renewalStampDutyTotalHkd",
      "op": "math.add",
      "args": [
        "$n.renewalStampDutyTotalRaw",
        "$p.zero"
      ]
    }
  ],
  "outputs": [
    {
      "id": "maxAllowedPctBps",
      "ref": "$n.maxAllowedPctBps",
      "type": "integer",
      "primary": true
    },
    {
      "id": "maxNewRentHkd",
      "ref": "$n.maxNewRentHkd",
      "type": "money",
      "primary": true
    },
    {
      "id": "rentDeltaHkd",
      "ref": "$n.rentDeltaHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "isCapHit",
      "ref": "$n.isCapHit",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "isMandatoryReduction",
      "ref": "$n.isMandatoryReduction",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "sduDepositCapHkd",
      "ref": "$n.sduDepositCapHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "sduSecondTermDepositCapHkd",
      "ref": "$n.sduSecondTermDepositCapHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "depositAmountHkd",
      "ref": "$n.depositAmountHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "advanceRentHkd",
      "ref": "$n.advanceRentHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "upfrontCashHkd",
      "ref": "$n.upfrontCashHkd",
      "type": "money",
      "primary": true
    },
    {
      "id": "depositExceedsSduCap",
      "ref": "$n.depositExceedsSduCap",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "stampDutyRentBaseRawHkd",
      "ref": "$n.stampDutyRentBaseRawHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "stampDutyRentBaseRoundedHkd",
      "ref": "$n.stampDutyRentBaseRoundedHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "stampDutyRateBps",
      "ref": "$n.stampDutyRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "stampDutyBaseHkd",
      "ref": "$n.stampDutyBaseHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "counterpartFeeHkd",
      "ref": "$n.counterpartFeeHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "stampDutyTotalHkd",
      "ref": "$n.stampDutyTotalHkd",
      "type": "money",
      "primary": true
    },
    {
      "id": "stampDutyHalfHkd",
      "ref": "$n.stampDutyHalfHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalMoveInWithHalfStampHkd",
      "ref": "$n.totalMoveInWithHalfStampHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "renewalStampDutyTotalHkd",
      "ref": "$n.renewalStampDutyTotalHkd",
      "type": "money",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
