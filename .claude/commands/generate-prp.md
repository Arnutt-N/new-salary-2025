# Generate PRP

## Feature file: $ARGUMENTS

Generate a complete PRP (Policy Reference Point) for feature implementation in the Thai HR Salary Calculation System. Ensure context is passed to enable self-validation and iterative refinement. Read the feature file first to understand requirements, existing patterns, and implementation considerations.

The AI agent receives the context you provide in the PRP plus training data. The agent has codebase access and Websearch capabilities, so include research findings and reference URLs to documentation.

## Research Process

1. **Codebase Analysis**
   - Search for similar calculation patterns in `script.js`
   - Review existing data structures in `salaryData.json`
   - Check UI patterns in `index.html` and `style.css`
   - Examine test examples in `examples/` directory
   - Note Thai/English bilingual conventions
   - Identify salary calculation modules and functions

2. **External Research**
   - Thai labor law documentation (mol.go.th)
   - JavaScript calculation best practices
   - Thai number formatting standards
   - Implementation examples (GitHub/StackOverflow/MDN)
   - Accessibility guidelines for bilingual interfaces
   - JSON data filtering and caching patterns

3. **Project-Specific Considerations**
   - Effective date handling (1/5/2024 vs 1/5/2025)
   - Institution type filtering (C#0@(/H2#0@()
   - Decimal precision for Thai Baht calculations
   - Mobile-first responsive design requirements
   - Client-side only implementation (no server)

## PRP Generation

Using project structure and `CLAUDE.md` guidelines:

### Critical Context to Include
- **Thai Labor Laws**: Specific calculation rules and rates
- **Data Structure**: salaryData.json schema and filtering patterns
- **Existing Functions**: Reference actual code from script.js
- **UI Patterns**: Bilingual form validation and display
- **Calculation Rules**: Base salary, OT rates, allowances
- **Browser Compatibility**: Target browsers and Thai font support

### Implementation Blueprint
- Reference existing calculation functions in `script.js`
- Follow Thai/English bilingual pattern
- Use project's JSON data structure
- Implement client-side validation
- Follow KISS/YAGNI principles from CLAUDE.md
- Include decimal precision handling (Math.round() pattern)

### Validation Gates (Must be Executable)
```bash
# Syntax validation
node -c script.js

# JSON data validation
node -e "JSON.parse(require('fs').readFileSync('salaryData.json', 'utf8'))"

# HTML validation (if W3C validator installed)
# html5validator index.html

# Manual testing checklist
# - Open index.html in browser
# - Test Thai number formatting
# - Verify calculation accuracy
# - Check responsive design
# - Test both institution types
# - Validate effective date switching
```

### Project-Specific Quality Gates
```javascript
// Calculation accuracy test
function validateCalculationPrecision(amount) {
    return Number.isFinite(amount) && 
           Math.round(amount * 100) / 100 === amount;
}

// Thai formatting test
function validateThaiNumberFormat(formatted) {
    return /^[0-9,]+(\.[0-9]{2})?$/.test(formatted);
}

// Data integrity test
function validateSalaryDataStructure(record) {
    return record.hasOwnProperty('dateEffective') &&
           record.hasOwnProperty('eduInstitute') &&
           record.hasOwnProperty('salaryMin') &&
           record.hasOwnProperty('salaryMax');
}
```

## Output
Save as: `PRPs/{feature-name}.md`

## Quality Checklist for Thai HR System
- [ ] Thai labor law compliance documented
- [ ] Bilingual UI patterns referenced
- [ ] Decimal precision handling specified
- [ ] Institution type filtering included
- [ ] Effective date logic documented
- [ ] JSON data structure validated
- [ ] Mobile responsiveness considered
- [ ] Client-side security measures
- [ ] Performance optimization noted
- [ ] Browser compatibility verified
- [ ] Thai font rendering tested
- [ ] Calculation examples provided

## Project Context References
- **Main Logic**: `script.js` - Core calculation functions
- **Data Source**: `salaryData.json` - 814 salary records
- **UI Structure**: `index.html` - Bilingual interface
- **Styling**: `style.css` - Mobile-first responsive design
- **Guidelines**: `CLAUDE.md` - Development philosophy and rules
- **Examples**: `examples/` - Test cases and validation
- **Institution Types**: C#0@( (577 records), H2#0@( (237 records)
- **Effective Dates**: 1/5/2024 (1 .. 2567), 1/5/2025 (1 .. 2568)