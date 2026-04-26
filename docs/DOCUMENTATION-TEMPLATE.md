# Documentation File Template

**Quick copy-paste template for creating new documentation files.**

**📋 For all standards, rules, and detailed guidelines, see:**

- **`.cursor/rules/documentation.mdc`** - Single source of truth for all documentation standards

**For actual directory structure, see:**

- **`docs/README.md`** - Current directory structure and organization

---

## Important: Project Scope

**⚠️ This is a PROTOTYPE project - Keep documentation simple and practical.**

- Focus on **how things work**, not theoretical concepts
- Document **implementation details**, not high-level architecture
- **No security documentation** - This is a prototype
- Keep it **practical and straightforward**

## File Structure Template

````markdown
# Document Title

[Home](../README.md) > [Section Directory](./README.md) > Document Title

## Table of Contents

- [Overview](#overview)
- [Main Section 1](#main-section-1)
- [Main Section 2](#main-section-2)
- [Examples](#examples)
- [Related Documentation](#related-documentation)

## Overview

Brief introduction (2-3 paragraphs maximum). Explain what this document covers and why it's important.

**Key Points:**

- Point 1
- Point 2
- Point 3

## Main Section 1

Detailed content here. Keep paragraphs concise (3-5 sentences each).

### Subsection 1.1

More detailed information...

### Subsection 1.2

Additional details...

## Main Section 2

More content...

### Subsection 2.1

Details...

## Examples

```typescript
// Code examples should be concise and well-commented
const example = 'Keep examples focused';
```
````

## Related Documentation

### In This Directory

- [Previous: Previous Document](./01-previous-document.md)
- [Next: Next Document](./03-next-document.md)

### Related Topics

- [Related Topic 1](../other-directory/01-topic.md)
- [Related Topic 2](../other-directory/02-topic.md)

### See Also

- [Detailed Component Docs](../frontend/components/component-name.md)
- [Architecture Overview](../architecture/arch-overview.md)

---

**Document Length:** ~XXX lines | **Last Updated:** YYYY-MM-DD

````

## Length Guidelines

**Target: 200-400 lines maximum** (files under 200 lines are acceptable)

**See `.cursor/rules/documentation.mdc` for detailed file length guidelines and splitting strategies.**

## Navigation Requirements

**See `.cursor/rules/documentation.mdc` for complete navigation standards.**

**Required Sections:**
1. **Breadcrumb Navigation** (Top of file)
2. **Table of Contents** (For files >200 lines)
3. **Related Documentation** (Bottom of file)

## Content Guidelines

**See `.cursor/rules/documentation.mdc` for complete content guidelines.**

**Quick Tips:**
- One main topic per file
- Clear, concise explanations
- Use Mermaid diagrams inline in markdown for complex concepts
- Link to actual code files when relevant

### Diagram Standards

#### Mermaid Diagrams
- Use Mermaid syntax for all diagrams
- Include diagrams directly in markdown files using ` ```mermaid ` code blocks
- Keep diagrams focused and readable
- Place diagrams near the relevant content they illustrate

#### Sequence Diagrams - Object Details Required

**All sequence diagrams MUST clearly identify object types.** Use short labels (no HTML like `<br/>`). Put type in the label or in a legend below.

1. **People/Users** — e.g. `participant User as User_Person` or `participant Approver as Approver_Person`
2. **Frontend Components** — e.g. `participant Form as Frontend_ClaimForm` or `participant App as Frontend_App`
3. **System Functions** — e.g. `participant Init as System_WorkflowInit` or `participant API as Backend_API`
4. **Data Storage** — e.g. `participant Storage as Storage_sessionStorage` or `participant DB as Database_PostgreSQL`

**Format:**
```mermaid
sequenceDiagram
    participant User as User_Person
    participant Form as Frontend_ClaimForm
    participant Init as System_ApprovalInit
    participant Storage as Storage_sessionStorage

    User->>Form: Fill and Submit Form
    Form->>Init: initializeApproval()
    Init-->>Form: Return phases
    Form->>Storage: Save Request
```

**Include a legend** after complex sequence diagrams:

```markdown
**Legend:**

- 👤 **Person/User** - Human actors
- 🖥️ **Frontend Component** - React UI components
- ⚙️ **System Function** - Business logic functions
- 💾 **Data Storage** - Persistence layer
```

**Why This Matters:**

- Clarifies which interactions are human vs. system
- Makes it easier to understand data flow
- Helps identify where errors might occur
- Improves documentation readability

## Checklist Before Publishing

**See `.cursor/rules/documentation.mdc` for complete checklist.**

**Quick Checklist:**

- [ ] File length is 200-400 lines (or split if longer)
- [ ] Breadcrumb navigation included
- [ ] Table of contents included (if >200 lines)
- [ ] Related documentation section included
- [ ] All internal links work
- [ ] Mermaid diagrams are inline using ` ```mermaid ` code blocks (if needed)
- [ ] **Sequence diagrams include object details** (see example above)
- [ ] File follows naming convention (`category-descriptive-name.md` - see `.cursor/rules/documentation.mdc` for category prefixes)
- [ ] Last updated date is current
