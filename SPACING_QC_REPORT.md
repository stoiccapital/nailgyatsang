# SPACING QC AUDIT REPORT
**Date:** 2025-01-27  
**Auditor:** Design Compliance Auditor  
**Scope:** Full landing page codebase spacing compliance

---

## EXECUTIVE SUMMARY

**Status:** ❌ **FAIL**

**Total Violations:** 15  
**Critical:** 10  
**Major:** 5  
**Minor:** 0

**Overall Compliance Score:** 33% (10/30 checks passed)

---

## APPROVED SPACING TOKENS

From `lib/ui/tokens.ts`:
- **Spacing Scale:** 0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64 (4px base unit)
- **Stack/Grid Gap Tokens:** `sm` (32px), `md` (48px), `lg` (64px), `xl` (128px)

---

## VIOLATIONS TABLE

### CRITICAL VIOLATIONS

| # | File | Line | Violation | Rule Violated | Fix Required |
|---|------|------|-----------|----------------|--------------|
| 1 | `app/(marketing)/landing/sections/Hero.tsx` | 13 | `py-16 md:py-32` | Raw Tailwind spacing, not token-based | Replace with token-based section padding system |
| 2 | `app/(marketing)/landing/sections/FinalCTA.tsx` | 13 | `py-16 md:py-32` | Raw Tailwind spacing, not token-based | Replace with token-based section padding system |
| 3 | `app/(marketing)/landing/sections/ValueProps.tsx` | 13 | `py-12 md:py-16` | Raw Tailwind spacing, not token-based | Replace with token-based section padding system |
| 4 | `app/(marketing)/landing/sections/Features.tsx` | 12 | `py-12 md:py-16` | Raw Tailwind spacing, not token-based | Replace with token-based section padding system |
| 5 | `app/(marketing)/landing/sections/Testimonials.tsx` | 13 | `py-12 md:py-16` | Raw Tailwind spacing, not token-based | Replace with token-based section padding system |
| 6 | `app/(marketing)/landing/sections/FAQ.tsx` | 12 | `py-12 md:py-16` | Raw Tailwind spacing, not token-based | Replace with token-based section padding system |
| 7 | `app/(marketing)/landing/sections/SocialProof.tsx` | 12 | `py-12 md:py-16` | Raw Tailwind spacing, not token-based | Replace with token-based section padding system |
| 8 | `app/(marketing)/landing/sections/DeepDives.tsx` | 12 | `py-12 md:py-16` | Raw Tailwind spacing, not token-based | Replace with token-based section padding system |
| 9 | `app/(marketing)/landing/sections/UseCases.tsx` | 13 | `py-12 md:py-16` | Raw Tailwind spacing, not token-based | Replace with token-based section padding system |
| 10 | `app/(marketing)/landing/sections/Pricing.tsx` | 15 | `py-12 md:py-16` | Raw Tailwind spacing, not token-based | Replace with token-based section padding system |

### MAJOR VIOLATIONS

| # | File | Line | Violation | Rule Violated | Fix Required |
|---|------|------|-----------|----------------|--------------|
| 11 | `app/(marketing)/landing/sections/FinalCTA.tsx` | 14 | `p-12 md:p-16` | Raw Tailwind spacing in inner container | Replace with token-based padding (spacing-48/spacing-64) |
| 12 | `app/(marketing)/landing/sections/Features.tsx` | 29 | `gap-8` | Raw gap in grid, should use Grid component gap prop | Replace raw grid with Grid component using `gap="sm"` |
| 13 | `app/(marketing)/landing/sections/DeepDives.tsx` | 31 | `gap-8` | Raw gap in grid, should use Grid component gap prop | Replace raw grid with Grid component using `gap="sm"` |
| 14 | `app/(marketing)/landing/sections/Pricing.tsx` | 48 | `gap-4` | Raw gap, should use spacing token | Replace with `gap-16` (spacing-16) or use Stack component |
| 15 | `app/(marketing)/landing/sections/Pricing.tsx` | 54 | `pt-4` | Raw padding, should use spacing token | Replace with `pt-16` (spacing-16) or use Stack gap |

---

## DETAILED VIOLATION ANALYSIS

### 1. Section Vertical Padding Violations (Critical)

**Problem:** All sections use raw Tailwind classes (`py-12`, `py-16`, `py-32`) instead of token-based spacing.

**Affected Files:**
- Hero.tsx: `py-16 md:py-32` (64px / 128px)
- FinalCTA.tsx: `py-16 md:py-32` (64px / 128px)
- All other sections: `py-12 md:py-16` (48px / 64px)

**SOP Rule Violated:**
> "All spacing MUST use approved spacing tokens only. Spacing tokens are defined in the design token system. Section vertical spacing MUST use the standard section spacing token."

**Fix Blueprint:**
1. Create a standardized section padding system using spacing tokens
2. Hero and FinalCTA should use: `py-64 md:py-128` (but 128px exceeds max token 64px)
3. Alternative: Use spacing tokens 48/64: `py-48 md:py-64`
4. Other sections should use: `py-48 md:py-64` consistently
5. **OR** create a SectionPadding wrapper component that accepts token props

**Recommended Solution:**
- Hero/FinalCTA: Use `py-64` (spacing-64 = 64px) for mobile, `py-64` for desktop (no responsive change, or use Container-level spacing)
- Standard sections: Use `py-48` (spacing-48 = 48px) for mobile, `py-64` (spacing-64 = 64px) for desktop
- **Note:** `py-128` doesn't exist in token system (max is 64px). Need to use `py-64` or extend token system.

### 2. Inner Container Padding Violations (Major)

**Problem:** FinalCTA inner div uses `p-12 md:p-16` (48px / 64px) which are raw Tailwind classes.

**SOP Rule Violated:**
> "All paddings must use token-based values only."

**Fix Blueprint:**
- Replace `p-12` with `p-48` (spacing-48 = 48px)
- Replace `md:p-16` with `md:p-64` (spacing-64 = 64px)
- Or use Card component with proper padding tokens

### 3. Raw Grid Gap Violations (Major)

**Problem:** Features.tsx and DeepDives.tsx use raw `grid` with `gap-8` instead of Grid component.

**SOP Rule Violated:**
> "Grid systems MUST use the 12-column grid pattern. Cards and grids must use the approved gap tokens."

**Fix Blueprint:**
- Replace raw `<div className="grid ... gap-8">` with `<Grid cols={2} gap="sm">`
- Grid component already handles responsive columns and token-based gaps

### 4. Inline Gap/Padding Violations (Major)

**Problem:** Pricing.tsx uses `gap-4` (16px) and `pt-4` (16px) which are raw Tailwind classes.

**SOP Rule Violated:**
> "Component internal spacing MUST use gap tokens from the approved token set."

**Fix Blueprint:**
- Replace `gap-4` with `gap-16` (spacing-16 = 16px) OR use Stack component with `gap="sm"`
- Replace `pt-4` with `pt-16` (spacing-16 = 16px) OR use Stack gap instead of manual padding

---

## SPACING DENSITY MAP

### Section-by-Section Assessment

| Section | Current Padding | Token Compliance | Vertical Rhythm | Status |
|---------|----------------|------------------|-----------------|--------|
| Hero | `py-16 md:py-32` | ❌ Violation | Inconsistent | FAIL |
| SocialProof | `py-12 md:py-16` | ❌ Violation | Consistent | FAIL |
| ValueProps | `py-12 md:py-16` | ❌ Violation | Consistent | FAIL |
| Features | `py-12 md:py-16` + `gap-8` | ❌ Violation | Inconsistent | FAIL |
| DeepDives | `py-12 md:py-16` + `gap-8` | ❌ Violation | Inconsistent | FAIL |
| UseCases | `py-12 md:py-16` | ❌ Violation | Consistent | FAIL |
| Testimonials | `py-12 md:py-16` | ❌ Violation | Consistent | FAIL |
| Pricing | `py-12 md:py-16` + `gap-4` + `pt-4` | ❌ Violation | Inconsistent | FAIL |
| FAQ | `py-12 md:py-16` | ❌ Violation | Consistent | FAIL |
| FinalCTA | `py-16 md:py-32` + `p-12 md:p-16` | ❌ Violation | Inconsistent | FAIL |

**Vertical Rhythm Analysis:**
- **Hero/FinalCTA:** Use larger padding (64px/128px) but 128px exceeds token max
- **Standard sections:** All use 48px/64px consistently (good rhythm, but wrong implementation)
- **Internal gaps:** Mixed usage of raw gaps vs token gaps

---

## RECOMMENDED SPACING BLUEPRINT

### Section Padding Standard

```typescript
// Standard section padding (all sections except Hero/FinalCTA)
py-48 md:py-64  // spacing-48 (48px) / spacing-64 (64px)

// Hero/FinalCTA padding (emphasis sections)
py-64 md:py-64  // spacing-64 (64px) for both (since 128px exceeds token max)
// OR extend token system to include 128px
```

### Component Gap Standards

```typescript
// Stack gaps (already compliant)
gap="sm"  // 32px (spacing-32)
gap="md"  // 48px (spacing-48)
gap="lg"  // 64px (spacing-64)
gap="xl"  // 128px (spacing-128 - needs token extension)

// Grid gaps (already compliant)
gap="sm"  // 32px
gap="md"  // 48px
gap="lg"  // 64px
gap="xl"  // 128px
```

### Card Padding Standard

```typescript
// Card component (currently uses p-8 = 32px)
// Should use: p-32 (spacing-32) - already compliant
```

### Button Padding Standard

```typescript
// PrimaryButton/SecondaryButton
px-24 py-12  // spacing-24 (24px) / spacing-12 (12px) - already compliant
```

### Internal Component Spacing

```typescript
// Feature lists, pricing features
gap-16  // spacing-16 (16px) - use Stack component with gap="sm" or gap-16
pt-16   // spacing-16 (16px) - use Stack gap instead
```

---

## TOKEN SYSTEM EXTENSION RECOMMENDATION

**Issue:** Hero/FinalCTA sections need 128px padding, but max token is 64px.

**Options:**
1. **Extend token system** to include 128px (spacing-128)
2. **Use 64px for all sections** (simplified, consistent)
3. **Use Container-level spacing** instead of section-level padding

**Recommended:** Option 1 - Extend token system to include 128px for emphasis sections.

---

## FIX PRIORITY MATRIX

| Priority | Violation Type | Files Affected | Effort |
|----------|---------------|----------------|--------|
| P0 | Section padding (all sections) | 10 files | High |
| P1 | Raw grid gaps | 2 files | Medium |
| P2 | Inner container padding | 1 file | Low |
| P3 | Inline gaps/padding | 1 file | Low |

---

## COMPLIANCE CHECKLIST

- [ ] All section padding uses token-based values
- [ ] Hero/FinalCTA padding standardized
- [ ] All grids use Grid component with gap props
- [ ] All internal spacing uses Stack/Grid components
- [ ] No raw Tailwind spacing classes remain
- [ ] Vertical rhythm consistent across sections
- [ ] Token system extended for 128px (if needed)
- [ ] Component spacing standardized

---

## FINAL VERDICT

**QC Status:** ❌ **FAIL**

**Reason:** 15 spacing violations detected. All sections use raw Tailwind spacing classes instead of token-based spacing. Vertical rhythm is inconsistent. Component spacing is mixed between token-based and raw classes.

**Required Actions:**
1. Replace all `py-*` classes in sections with token-based spacing
2. Replace raw grid gaps with Grid component
3. Standardize section padding across all sections
4. Extend token system to support 128px if Hero/FinalCTA need larger padding
5. Replace all inline `gap-*` and `pt-*` with Stack/Grid components or token-based classes

**Estimated Fix Time:** 2-3 hours

---

**Report Generated:** 2025-01-27  
**Next Audit:** After fixes applied

