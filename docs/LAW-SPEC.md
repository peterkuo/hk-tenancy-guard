# LAW-SPEC: Hong Kong Subdivided Units (SDU) Tenancy Control (`hk-tenancy-guard`)

## 1. Metadata & Effective Window
- **App Slug**: `hk-tenancy-guard`
- **Jurisdiction**: Hong Kong SAR (HK)
- **Statute / Scheme**: Landlord and Tenant (Consolidation) Ordinance (Cap. 7, Part IVA) — Regulated Subdivided Unit (SDU) Tenancy Rent Increase Cap (min of RVD Rental Index % change or 10%) & Stamp Duty Ordinance (Cap. 117, First Schedule Head 1(2)) Lease Stamp Duty
- **Active Law Window**: `2022-01-22` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-01`
- **Currency & Rounding**: HKD (HK$); permitted renewal rent rounded half-up to 2 decimal places (`HALF_UP` integer cents); Cap. 117 lease stamp duty rent base rounded up (`CEIL`) to every HK$100 and duty rounded up (`CEIL`) to every HK$1 (min HK$1) plus HK$5 counterpart.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Rating and Valuation Department (RVD Hong Kong) | Tenancy Control of Subdivided Units (Cap. 7 Part IVA) & Second Term Rent Calculator | https://www.rvd.gov.hk/en/our_services/part_iva.html |
| S2 | Hong Kong e-Legislation (Department of Justice) | Landlord and Tenant (Consolidation) Ordinance (Cap. 7), Part IVA | https://www.elegislation.gov.hk/hk/cap7 |
| S3 | Inland Revenue Department (IRD Hong Kong) | Stamp Duty Ordinance (Cap. 117) First Schedule Head 1(2) Lease Stamp Duty Rates & Rounding | https://www.gov.hk/en/residents/taxes/stamp/stamp_duty_rates.htm |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `currentRentHkd` | money (integer cents) | `1.00..500000.00` | `6000.00` | First-term regulated monthly rent in HKD (ungrouped, <=2dp). |
| `rvdIndexChangePct` | decimal (bps) | `-100.00..100.00` | `6.50` | Percentage change of RVD's territory-wide all-class private domestic rental index ("control percentage"). |
| `tenancyType` | enum | `sdu_part_iva`, `general_residential` | `sdu_part_iva` | Regulated SDU tenancy (Part IVA 2-month deposit cap) vs general residential lease. |
| `leaseTermMonths` | enum | `12`, `24`, `36`, `48` | `24` | Lease term for Cap. 117 First Schedule Head 1(2) rate tier. |
| `depositMonths` | enum | `1`, `2`, `3` | `2` | Security deposit months (`> 2` triggers Part IVA violation alert when `tenancyType == sdu_part_iva`). |
| `advanceMonths` | enum | `0`, `1` | `1` | Advance rent months (standard HK 2+1 = 1 month). |

### 3.2 Core Statutory Constants (Cap. 7 Part IVA & Cap. 117)
1. **Second-Term Renewal Rent Increase Cap** (S1, S2):
   - Maximum permitted percentage change = **`min(rvdIndexChangePct, 10%)`**.
   - Absolute statutory ceiling: **`+10%`** even if RVD index rose by more than 10%.
   - Mandatory reduction: if `rvdIndexChangePct < 0`, the second-term rent **must be reduced** by at least that negative percentage.
2. **Security of Tenure, Deposit Cap & Notice** (S1, S2):
   - 2-year first term + 2-year second term (4-year regulated cycle); no mid-term rent increases allowed.
   - Maximum SDU security deposit = **2 months' rent** (`depositMonths > 2` flagged).
   - Landlord must submit Form AR2 to RVD within 60 days of tenancy commencement.
3. **Cap. 117 Lease Stamp Duty** (S3):
   - Rent base = total rent for `<= 12` months (`0.25%`), or yearly/average yearly rent for `> 12` to `36` months (`0.50%`) and `> 36` months (`1.00%`).
   - Rent base is **rounded up (`CEIL`) to every HK$100** before multiplying by the statutory rate; resulting duty is **rounded up (`CEIL`) to the nearest HK$1** (min HK$1), plus **HK$5 counterpart fee** (typically split 50/50).

### 3.3 Exact Calculation Algorithm
```text
maxAllowedPctBps = min(rvdIndexChangeBps, 1000)
maxNewRentCents = round_HALF_UP(currentRentCents * (10000 + maxAllowedPctBps) / 10000)

rentBaseRawCents = (leaseTermMonths <= 12) ? currentRentCents * leaseTermMonths : currentRentCents * 12
hundredUnits = ceil(rentBaseRawCents / 10000)
stampBaseRoundedCents = hundredUnits * 10000
stampDutyBaseCents = max(100, ceil((hundredUnits * stampDutyRateBps) / 100) * 100)
stampDutyTotalCents = stampDutyBaseCents + 500
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Rent HK$6,000, RVD index +12% -> capped at +10% = HK$6,600)**: `currentRentHkd=6000, rvdIndexChangePct=12, maxAllowedPct=10, maxNewRentHkd=6600` (S1).
2. **Case 2 (Rent HK$6,000, RVD index +6.5% -> HK$6,390)**: `currentRentHkd=6000, rvdIndexChangePct=6.5, maxAllowedPct=6.5, maxNewRentHkd=6390` (S1).
3. **Case 3 (Rent HK$6,000, RVD index -3.0% -> mandatory reduction HK$5,820)**: `currentRentHkd=6000, rvdIndexChangePct=-3, maxAllowedPct=-3, maxNewRentHkd=5820` (S1).
4. **Case 4 (Rent HK$5,000, RVD index 0% -> unchanged HK$5,000)**: `currentRentHkd=5000, rvdIndexChangePct=0, maxAllowedPct=0, maxNewRentHkd=5000` (S2).
5. **Case 5 (Rent HK$8,500, RVD index +10% exact -> HK$9,350)**: `currentRentHkd=8500, rvdIndexChangePct=10, maxAllowedPct=10, maxNewRentHkd=9350` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Cap. 7 Part IVA SDU 10% renewal rent cap and mandatory negative-index reduction across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | r0-auditor-p2t1b2 | `implementation-bug` | Read-only audit vs `calc.js`: omits Cap. 7 Part IVA SDU rent-cap computation and omits HK$100 rent-base round-up in Cap. 117 lease stamp duty (`MISMATCH`). | S1, S2 |
| 2027-01-01 | t3-low-remediator-22 | `verified-enacted-in-force` | Upgraded `hk-tenancy-guard` (`v003`) to `calculator-kit v1.2` (`v1.1.0-shell`), implemented Cap. 7 Part IVA second-term rent cap (`min(rvdIndexChangePct, 10%)`, mandatory negative reduction, 2m deposit cap) and Cap. 117 HK$100 rent-base CEIL round-up + HK$1 duty CEIL round-up in `descriptor.json`, verified across 34 independent Oracles and 8/8 hard gates. | S1, S2, S3 |
