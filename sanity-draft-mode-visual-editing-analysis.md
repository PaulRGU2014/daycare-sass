# Sanity Draft Mode and Visual Editing Analysis Report

## Executive Summary

After thoroughly reviewing the Next.js and Sanity project files, I have identified several critical issues with the implementation of draft mode and visual editing. The main problems stem from inconsistent client configurations, improper data fetching patterns, and incomplete visual editing setup.

## Critical Issues Identified

### 1. **Multiple Conflicting Sanity Client Configurations**

**Problem**: The project has three different Sanity client configurations that are used inconsistently throughout the application.

**Files Affected**:
- `frontend/src/sanity/client.ts` (draft-aware client with stega)
- `frontend/src/sanity/lib/client.ts` (CDN-enabled client without draft support)
- `frontend/client.js` (legacy client configuration)

**Specific Issues**:
- The dynamic page layout `[...slug]/layout.tsx:18-19` uses the legacy `client` from `../../../client` instead of the proper draft-aware client
- This causes data fetching to bypass draft mode completely for dynamic pages
- The legacy client uses an outdated API version (`2021-03-25`) vs the current `2024-08-15`

**Impact**: Dynamic pages will never show draft content, completely breaking the draft mode functionality for those pages.

**Recommendation**: 
1. Remove the legacy `client.js` file
2. Update `[...slug]/layout.tsx` to use `sanityFetch` from `@/sanity/client`
3. Ensure all data fetching uses the centralized, draft-aware client

### 2. **Missing Visual Editing Setup for Dynamic Pages**

**Problem**: The `VisualEditing` component is only included in the root layout but not properly configured for dynamic pages.

**Files Affected**:
- `frontend/src/app/layout.tsx` (has VisualEditing)
- `frontend/src/app/[...slug]/layout.tsx` (missing VisualEditing)

**Issues**:
- Dynamic pages have their own layout that doesn't inherit visual editing capabilities
- No stega encoding for dynamic page data fetching
- Visual editing will not work on dynamic pages

**Recommendation**:
1. Move the VisualEditing component and draft mode detection to a higher level
2. Ensure all layouts inherit visual editing capabilities
3. Use consistent data fetching patterns across all pages

### 3. **Improper Draft Mode Data Fetching**

**Problem**: Dynamic pages bypass the draft-aware `sanityFetch` function and use direct client calls.

**Files Affected**:
- `frontend/src/app/[...slug]/layout.tsx:18-19`

**Code Issues**:
```typescript
// WRONG - bypasses draft mode
client.fetch(`*[_type=="header"]{...}`)
client.fetch(`*[_type=="footer"]{...}`)

// SHOULD BE - uses draft-aware fetching
sanityFetch({ query: `*[_type=="header"]{...}`, tags: ["header"] })
```

**Impact**: Header and footer data will never reflect draft content on dynamic pages.

**Recommendation**: Replace all direct `client.fetch()` calls with `sanityFetch()` calls that respect draft mode.

### 4. **Inconsistent Page Structure and Data Fetching**

**Problem**: The root page and dynamic pages have different structures and data fetching patterns.

**Files Affected**:
- `frontend/src/app/page.tsx`
- `frontend/src/app/[...slug]/page.tsx`

**Issues**:
- Root page includes `Analytics` component, dynamic pages don't
- Root page renders Header/Footer, dynamic pages rely on layout
- Inconsistent error handling between pages
- Different brand names in metadata ("Bizybee" vs "KruPaul.com")

**Impact**: Inconsistent user experience and potential visual editing issues.

**Recommendation**: Standardize the page structure and data fetching patterns across all pages.

### 5. **Stega Configuration Issues**

**Problem**: The stega configuration in the main client is overly complex and may not work correctly in all environments.

**Files Affected**:
- `frontend/src/sanity/client.ts:16-22`

**Issues**:
```typescript
stega: {
  enabled: process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" ||
           process.env.NODE_ENV === "development" ||
           !!process.env.SANITY_API_READ_TOKEN,
  studioUrl: process.env.NEXT_PUBLIC_SANITY_STUDIO_URL || "/admin",
}
```

The logic for enabling stega is problematic because:
- It enables stega in production when `SANITY_API_READ_TOKEN` exists, which may expose tokens
- The studioUrl fallback may not be correct for all deployments

**Recommendation**: Simplify stega configuration to only enable in draft mode or development.

### 6. **Missing Error Handling for Draft Mode**

**Problem**: The draft mode enable route and data fetching lack proper error handling.

**Files Affected**:
- `frontend/src/app/api/draft-mode/enable/route.ts`
- `frontend/src/sanity/client.ts:37-38`

**Issues**:
- The enable route doesn't validate if the token has proper permissions
- No error handling for invalid draft mode tokens
- No fallback behavior when draft mode fails

**Recommendation**: Add comprehensive error handling and validation for draft mode operations.

### 7. **Middleware Pathname Injection Issues**

**Problem**: The middleware injects pathname using headers, but this approach has limitations.

**Files Affected**:
- `frontend/src/middleware.ts:10`
- Usage in page components

**Issues**:
- Header-based pathname injection can be unreliable
- May not work correctly with static generation
- Could cause issues with caching

**Recommendation**: Use Next.js built-in routing instead of header injection for pathname detection.

### 8. **Missing Sanity Studio Integration**

**Problem**: Visual editing requires proper Sanity Studio integration, but the configuration is incomplete.

**Files Affected**:
- Missing or incomplete studio configuration for visual editing

**Issues**:
- No proper document actions for enabling preview mode
- Missing structure configuration for visual editing
- No proper desk tool setup for drafts

**Recommendation**: Implement proper Sanity Studio configuration with document actions and structure for visual editing.

## Detailed Recommendations

### Immediate Fixes Required

1. **Consolidate Client Configuration**
   - Remove `frontend/client.js`
   - Update all imports to use `sanityFetch` from `@/sanity/client`
   - Ensure consistent API versions across all clients

2. **Fix Dynamic Page Data Fetching**
   - Update `[...slug]/layout.tsx` to use `sanityFetch`
   - Ensure all data fetching respects draft mode

3. **Standardize Visual Editing Setup**
   - Move `VisualEditing` component to a shared location
   - Ensure all layouts have access to visual editing
   - Implement consistent stega encoding

4. **Improve Error Handling**
   - Add proper error handling for draft mode operations
   - Implement fallback behavior for failed draft mode

### Long-term Improvements

1. **Implement Proper Studio Integration**
   - Configure document actions for preview mode
   - Set up proper desk structure for drafts
   - Implement preview URLs in studio

2. **Optimize Performance**
   - Review caching strategies for draft vs published content
   - Implement proper revalidation tags
   - Optimize client configuration for different environments

3. **Enhance Developer Experience**
   - Add proper TypeScript types for all Sanity queries
   - Implement better error messages and debugging
   - Create consistent patterns for data fetching

## Risk Assessment

- **High Risk**: Dynamic pages completely bypass draft mode
- **High Risk**: Inconsistent client configurations may cause data inconsistencies
- **Medium Risk**: Visual editing may not work on dynamic pages
- **Medium Risk**: Error handling gaps may cause application crashes
- **Low Risk**: Performance and caching issues

## Next Steps

1. Fix the critical client configuration issues first
2. Update all data fetching to use consistent patterns
3. Test draft mode functionality across all pages
4. Implement proper visual editing setup
5. Add comprehensive error handling
6. Perform end-to-end testing of the complete visual editing workflow

This analysis provides a roadmap for fixing the draft mode and visual editing issues in the project. The fixes should be implemented in the order of priority to ensure a functional preview and visual editing experience.