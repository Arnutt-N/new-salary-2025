# Execute PRP

Implement a feature in the Thai HR Salary Calculation System using the specified PRP file.

## PRP File: $ARGUMENTS

## Execution Process

1. **Load PRP**
   - Read the specified PRP file from `PRPs/` directory
   - Understand all context and requirements for Thai salary calculations
   - Follow all instructions in the PRP and extend research if needed
   - Ensure you have all context for bilingual implementation (Thai/English)
   - Verify understanding of effective dates (1/5/2024 vs 1/5/2025)
   - Review institution type requirements (C#0@(/H2#0@()
   - Do additional web searches for Thai labor law or technical patterns as needed

2. **ULTRATHINK & Planning**
   - Think comprehensively before executing the plan
   - Create a detailed implementation plan addressing all PRP requirements
   - Break down complex tasks into smaller, manageable steps using TodoWrite tool
   - Identify existing patterns in codebase to follow:
     - Calculation functions in `script.js`
     - Data filtering patterns for `salaryData.json`
     - UI patterns in `index.html` for bilingual interfaces
     - Styling patterns in `style.css` for responsive design
   - Plan for Thai-specific requirements (number formatting, language support)
   - Consider decimal precision handling for Thai Baht calculations

3. **Execute Implementation**
   - Follow KISS/YAGNI principles from `CLAUDE.md`
   - Implement all required functionality
   - Maintain existing project structure and conventions
   - Use established patterns for:
     - JSON data filtering and caching
     - Bilingual form validation
     - Thai number formatting
     - Client-side calculations
     - Responsive mobile-first design
   - Ensure all functions are under 50 lines with clear purposes
   - Add descriptive Thai/English bilingual comments for business logic

4. **Validate Implementation**
   - Run each validation command specified in the PRP
   - Test calculation accuracy with Thai salary rules
   - Verify bilingual interface functionality
   - Check responsive design across devices
   - Validate JSON data structure integrity
   - Test effective date switching logic
   - Verify institution type filtering
   - Fix any validation failures
   - Re-run validation until all tests pass

5. **Project-Specific Validation**
   ```bash
   # Syntax validation
   node -c script.js
   
   # JSON data validation
   node -e "JSON.parse(require('fs').readFileSync('salaryData.json', 'utf8'))"
   
   # Manual testing checklist
   # - Open index.html in browser
   # - Test Thai number formatting (comma separators)
   # - Verify calculation precision (2 decimal places)
   # - Check responsive design on mobile
   # - Test both institution types (C#0@(/H2#0@()
   # - Validate effective date switching (2024/2025)
   # - Verify bilingual interface elements
   # - Test form validation with Thai error messages
   ```

6. **Quality Assurance**
   - Ensure decimal precision using `Math.round((amount * 100)) / 100` pattern
   - Validate Thai currency formatting with `Intl.NumberFormat('th-TH')`
   - Check accessibility for bilingual content
   - Verify mobile responsiveness on actual devices
   - Test calculation accuracy against known salary scales
   - Ensure proper error handling with Thai/English messages
   - Validate client-side security measures (input sanitization)

7. **Completion Verification**
   - Ensure all PRP checklist items are completed
   - Run final validation suite
   - Test full user workflow from data input to result display
   - Verify integration with existing codebase
   - Check that no existing functionality is broken
   - Report completion status with implementation summary
   - Re-read the PRP to confirm all requirements implemented

8. **Documentation Updates** (if required by PRP)
   - Update code comments for new functions
   - Add examples to `examples/` directory if specified
   - Update any relevant documentation only if explicitly requested in PRP

## Project Context During Execution

### File References
- **Core Logic**: `script.js` - Main calculation functions
- **Data Source**: `salaryData.json` - 814 salary records (577 domestic, 237 foreign)
- **UI Structure**: `index.html` - Bilingual interface components
- **Styling**: `style.css` - Mobile-first responsive design
- **Guidelines**: `CLAUDE.md` - Development philosophy and coding standards
- **Examples**: `examples/` - Test cases and validation examples

### Key Requirements to Maintain
- Client-side only implementation (no server dependencies)
- Precise decimal calculations for Thai Baht (2 decimal places)
- Bilingual support (Thai primary, English secondary)
- Mobile-first responsive design
- Support for both effective dates (1/5/2024, 1/5/2025)
- Institution type filtering (C#0@(, H2#0@()
- Thai labor law compliance
- Browser compatibility (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)

### Error Recovery Patterns
- If calculation precision fails ’ Use `Math.round()` pattern from existing code
- If JSON filtering fails ’ Reference existing `filterSalaryData()` function
- If Thai formatting fails ’ Use `Intl.NumberFormat('th-TH')` pattern
- If validation fails ’ Check existing validation functions in `script.js`
- If responsive design breaks ’ Follow existing CSS Grid/Flexbox patterns
- If bilingual content fails ’ Reference existing Thai/English patterns in HTML

Note: Always reference the original PRP file if clarification is needed during implementation. Extend research if Thai labor law or technical requirements are unclear.