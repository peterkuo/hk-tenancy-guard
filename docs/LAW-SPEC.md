# LAW-SPEC: Hong Kong Subdivided Units (SDU) Tenancy Control (`hk-tenancy-guard`)

## 1. Metadata & Effective Window
- **App Slug**: `hk-tenancy-guard`
- **Jurisdiction**: Hong Kong SAR (HK)
- **Statute / Scheme**: Landlord and Tenant (Consolidation) Ordinance (Cap. 7, Part IVA) — Regulated Subdivided Unit (SDU) Tenancy Rent Increase Cap (min of RVD Rental Index % change or 10%)
- **Active Law Window**: `2022-01-22` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-01`
- **Currency & Rounding**: HKD (HK$); permitted renewal rent rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Rating and Valuation Department (RVD Hong Kong) | Tenancy Control of Subdivided Units (Cap. 7 Part IVA) & Second Term Rent Calculator | https://www.rvd.gov.hk/en/our_services/part_iva.html |
| S2 | Hong Kong e-Legislation (Department of Justice) | Landlord and Tenant (Consolidation) Ordinance (Cap. 7), Part IVA | https://www.elegislation.gov.hk/hk/cap7 |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `currentRentHkd` | number | `> 0` | `6000` | First-term regulated monthly rent in HKD. |
| `rvdIndexChangePct` | number | `-100..100` | `6.5` | Percentage change of RVD's territory-wide all-class private domestic rental index over the reference period ("control percentage"). |

### 3.2 Core Statutory Constants (Cap. 7 Part IVA)
1. **Second-Term Renewal Rent Increase Cap** (S1, S2):
   - Maximum permitted percentage change = **`min(rvdIndexChangePct, 10%)`**.
   - Absolute statutory ceiling: **`+10%`** even if RVD index rose by more than 10%.
   - Mandatory reduction: if `rvdIndexChangePct < 0`, the second-term rent **must be reduced** by at least that negative percentage.
2. **Security of Tenure & Notice**:
   - 2-year first term + 2-year second term (4-year regulated cycle); no mid-term rent increases allowed.
   - Landlord must submit Form AR2 to RVD within 60 days of tenancy commencement.

### 3.3 Exact Calculation Algorithm
```text
maxAllowedPct = min(rvdIndexChangePct, 10)
maxNewRentHkd = round2(currentRentHkd * (1 + maxAllowedPct / 100))
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Rent HK$6,000, RVD index +12% -> capped at +10% = HK$6,600)**: `currentRentHkd=6000, rvdIndexChangePct=12, maxAllowedPct=10, maxNewRentHkd=6600` (S1).
2. **Case 2 (Rent HK$6,000, RVD index +6.5% -> HK$6,390)**: `currentRentHkd=6000, rvdIndexChangePct=6.5, maxAllowedPct=6.5, maxNewRentHkd=6390` (S1).
3. **Case 3 (Rent HK$6,000, RVD index -3.0% -> mandatory reduction HK$5,820)**: `currentRentHkd=6000, rvdIndexChangePct=-3, maxAllowedPct=-3, maxNewRentHkd=5820` (S1).
4. **Case 4 (Rent HK$5,000, RVD index 0% -> unchanged HK$5,000)**: `currentRentHkd=5000, rvdIndexChangePct=0, maxAllowedPct=0, maxNewRentHkd=5000` (S2).
5. **Case 5 (Rent HK$8,500, RVD index +10% exact -> HK$9,350)**: `currentRentHkd=8500, rvdIndexChangePct=10, maxAllowedPct=10, maxNewRentHkd=9350` (S1).

## 5. Uncertainties & Open Questions
- **Runtime Audit Finding (`MISMATCH`)**: `calc.js:1-283` implements general HK `1+1` lease notice, deposit, and Cap. 117 stamp duty with only a boolean SDU deposit warning (`isSdu && depositMonths > 2`), omitting Cap. 7 Part IVA SDU second-term rent-cap calculation (`min(rvdIndexChangePct, 10)`); Cap. 117 lease stamp duty (`calc.js:230-248`) also omits HK$100 rent-base round-up.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Cap. 7 Part IVA SDU 10% renewal rent cap and mandatory negative-index reduction across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | r0-auditor-p2t1b2 | `implementation-bug` | Read-only audit vs `calc.js`: omits Cap. 7 Part IVA SDU rent-cap computation and omits HK$100 rent-base round-up in Cap. 117 lease stamp duty (`MISMATCH`). | S1, S2 |
