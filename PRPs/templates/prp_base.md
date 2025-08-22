# PRP Base Template - HR Salary Calculation System

## Purpose
Template optimized for implementing features in the Thai HR Salary Calculation System with sufficient context and validation capabilities for accurate salary calculations.

## Core Principles
1. **Context is King**: Include ALL Thai labor law requirements, calculation rules, and edge cases
2. **Validation Loops**: Provide test calculations the implementation can verify against
3. **Bilingual Support**: Maintain Thai/English throughout
4. **Progressive Success**: Start with basic calculations, validate, then add complexity
5. **Global Rules**: Follow all rules in CLAUDE.md, especially date effectiveness (1/5/2024 and 1/5/2025)

---

## Goal
[What needs to be built - be specific about the calculation feature and UI requirements]

## Why
- [Business value for HR department]
- [Compliance with Thai labor laws]
- [Problems this solves for payroll processing]
- [Integration with existing salary structures]

## What
[User-visible behavior and calculation requirements]

### Success Criteria
- [ ] Calculations match Thai labor law requirements
- [ ] Support both 2024 (1/5/2567) and 2025 (1/5/2568) effective dates
- [ ] Results accurate to 2 decimal places
- [ ] Bilingual interface (Thai/English)
- [ ] Mobile-responsive design
- [ ] All test cases pass

## All Needed Context

### Documentation & References
```yaml
# MUST READ - Include these in your context window
- file: CLAUDE.md
  why: Core development guidelines and Thai salary rules
  
- file: salaryData.js
  why: Contains salary tables and rates for calculations
  
- url: www.mol.go.th
  section: Minimum wage announcements
  critical: Current rates and regulations
  
- file: PRPs/calculation_rules.md
  why: Detailed calculation formulas and edge cases

- file: examples/test_calculations.js
  why: Reference calculations to validate against
```

### Current Codebase Structure
```bash
new-salary-2025/
├── index.html          # Main UI
├── script.js           # Core calculation logic
├── style.css          # Styling
├── salaryData.js      # Salary data tables
├── examples/
│   ├── test_calculations.js
│   └── edge_cases.js
├── PRPs/
│   ├── PRP_base.md    # This template
│   └── [feature_specific].md
└── CLAUDE.md          # Development guidelines
```

### Desired Features/Files to Add
```bash
new-salary-2025/
├── [new_feature].js    # New calculation module
├── components/
│   └── [ui_component].js  # New UI component
└── tests/
    └── test_[feature].html  # Test harness
```

### Known Gotchas & Thai Salary Quirks
```javascript
// CRITICAL: Thai salary calculations use 30-day month standard
// Example: Daily rate = Monthly / 30 (not actual days in month)

// CRITICAL: Decimal precision must be exactly 2 places
// Example: Use Math.round(amount * 100) / 100

// CRITICAL: Different OT rates for different scenarios
// - Regular OT: 1.5x
// - Holiday OT: 3.0x  
// - Night shift: 2.0x

// CRITICAL: Effective dates
// - 2024 rates: Effective 1 May 2024 (1 พ.ค. 2567)
// - 2025 rates: Effective 1 May 2025 (1 พ.ค. 2568)
```

## Implementation Blueprint

### Data Models and Structure

```javascript
// Salary calculation data structure
const salaryCalculation = {
    effectiveDate: '2025-05-01',  // or '2024-05-01'
    employee: {
        id: '',
        name: '',
        employeeType: '', // ข้าราชการ, พนักงานราชการ, etc.
        baseSalary: 0,
        position: '',
        level: 0,
        step: 0
    },
    calculations: {
        monthly: 0,
        daily: 0,
        hourly: 0,
        overtime: {
            regular: 0,
            holiday: 0,
            night: 0
        },
        allowances: {
            position: 0,
            special: 0,
            other: 0
        },
        deductions: {
            tax: 0,
            socialSecurity: 0,
            providentFund: 0
        },
        netPay: 0
    }
};
```

### Implementation Tasks

```yaml
Task 1: Create Core Calculation Module
MODIFY script.js:
  - ADD calculateSalaryByDate(date, employeeData)
  - ADD validation for minimum wage by date
  - PRESERVE existing calculation functions

Task 2: Add Date Selector UI
MODIFY index.html:
  - ADD date selector dropdown
  - ADD comparison mode toggle
  - PRESERVE existing form structure

Task 3: Implement Comparison Feature
CREATE components/salaryComparison.js:
  - MIRROR pattern from script.js calculations
  - ADD side-by-side comparison display
  - CALCULATE percentage differences

Task 4: Add Validation Tests
CREATE tests/test_date_calculations.html:
  - TEST both 2024 and 2025 calculations
  - VALIDATE against known correct values
  - CHECK edge cases
```

### Per Task Pseudocode

```javascript
// Task 1: Core Calculation Module
function calculateSalaryByDate(effectiveDate, employeeData) {
    // PATTERN: Always validate date first
    if (!['2024-05-01', '2025-05-01'].includes(effectiveDate)) {
        throw new Error('Invalid effective date');
    }
    
    // GOTCHA: Get correct salary table for date
    const salaryTable = salaryTables[effectiveDate];
    
    // CRITICAL: Validate minimum wage
    const minWage = salaryTable.minimumWage.bangkok;
    const dailyRate = employeeData.baseSalary / 30;
    
    if (dailyRate < minWage) {
        throw new Error(`เงินเดือนต่ำกว่าค่าแรงขั้นต่ำ (Below minimum wage: ${minWage} THB/day)`);
    }
    
    // PATTERN: Standard calculation flow
    const calculations = {
        monthly: employeeData.baseSalary,
        daily: Math.round(employeeData.baseSalary / 30 * 100) / 100,
        hourly: Math.round(employeeData.baseSalary / 30 / 8 * 100) / 100
    };
    
    // PATTERN: Calculate allowances based on employee type
    calculations.allowances = calculateAllowances(
        employeeData.employeeType,
        employeeData.position,
        salaryTable
    );
    
    return calculations;
}

// Task 2: Date Selector Implementation
function initializeDateSelector() {
    const selector = document.getElementById('effectiveDate');
    
    // PATTERN: Populate with available dates
    const dates = [
        { value: '2024-05-01', label: '1 พ.ค. 2567 (May 1, 2024)' },
        { value: '2025-05-01', label: '1 พ.ค. 2568 (May 1, 2025)' }
    ];
    
    dates.forEach(date => {
        const option = new Option(date.label, date.value);
        selector.add(option);
    });
    
    // GOTCHA: Default to latest date
    selector.value = '2025-05-01';
    
    // PATTERN: Trigger recalculation on change
    selector.addEventListener('change', recalculateAll);
}
```

### Integration Points
```yaml
HTML:
  - location: index.html
  - add: Date selector in form section
  - add: Comparison toggle button
  - add: Results comparison table

CSS:
  - location: style.css  
  - add: .date-selector styling
  - add: .comparison-table responsive grid
  - add: .difference-positive/negative colors

JAVASCRIPT:
  - location: script.js
  - import: salaryTables from salaryData.js
  - add: Event listeners for date changes
  - add: Comparison calculation functions

DATA:
  - location: salaryData.js
  - structure: Separate 2024 and 2025 data
  - validate: Minimum wage rates correct
```

## Validation Loop

### Level 1: Syntax & Input Validation
```javascript
// Test input validation
function validateInputs() {
    // Check required fields
    const required = ['baseSalary', 'employeeType', 'effectiveDate'];
    required.forEach(field => {
        if (!document.getElementById(field).value) {
            console.error(`Missing required field: ${field}`);
            return false;
        }
    });
    
    // Check salary is numeric and positive
    const salary = parseFloat(document.getElementById('baseSalary').value);
    if (isNaN(salary) || salary <= 0) {
        console.error('Invalid salary amount');
        return false;
    }
    
    return true;
}
```

### Level 2: Calculation Tests
```javascript
// Test cases with expected results
const testCases = [
    {
        input: {
            effectiveDate: '2024-05-01',
            baseSalary: 15000,
            employeeType: 'ข้าราชการ'
        },
        expected: {
            daily: 500.00,
            hourly: 62.50,
            overtime_regular: 93.75  // 62.50 * 1.5
        }
    },
    {
        input: {
            effectiveDate: '2025-05-01',
            baseSalary: 15000,
            employeeType: 'ข้าราชการ'
        },
        expected: {
            daily: 500.00,
            hourly: 62.50,
            overtime_holiday: 187.50  // 62.50 * 3.0
        }
    }
];

// Run tests
testCases.forEach((test, index) => {
    const result = calculateSalaryByDate(test.input.effectiveDate, test.input);
    
    Object.keys(test.expected).forEach(key => {
        if (result[key] !== test.expected[key]) {
            console.error(`Test ${index} failed for ${key}: 
                         Expected ${test.expected[key]}, 
                         Got ${result[key]}`);
        }
    });
});
```

### Level 3: UI Integration Test
```javascript
// Manual test checklist
function runUITests() {
    console.log('UI Test Checklist:');
    console.log('1. Date selector shows both 2024 and 2025 options');
    console.log('2. Changing date triggers recalculation');
    console.log('3. Comparison mode shows both calculations side-by-side');
    console.log('4. Differences highlighted in green (increase) or red (decrease)');
    console.log('5. Thai and English labels display correctly');
    console.log('6. Mobile responsive layout works');
    console.log('7. Print view formats correctly');
}

// Test specific UI interaction
document.getElementById('testButton').addEventListener('click', () => {
    // Set test values
    document.getElementById('baseSalary').value = '15000';
    document.getElementById('employeeType').value = 'ข้าราชการ';
    document.getElementById('effectiveDate').value = '2025-05-01';
    
    // Trigger calculation
    document.getElementById('calculateButton').click();
    
    // Verify results displayed
    const dailyResult = document.getElementById('dailyRate').textContent;
    console.assert(dailyResult === '500.00', 'Daily rate calculation failed');
});
```

## Final Validation Checklist
- [ ] All calculations match expected values
- [ ] Both 2024 and 2025 rates work correctly
- [ ] Minimum wage validation triggers appropriately
- [ ] Decimal precision is exactly 2 places
- [ ] Thai/English text displays correctly
- [ ] Mobile responsive design works
- [ ] Comparison feature shows accurate differences
- [ ] No JavaScript console errors
- [ ] Form validation prevents invalid inputs
- [ ] Results can be printed/exported

## Common Implementation Patterns

### Number Formatting
```javascript
// ALWAYS use this pattern for Thai currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('th-TH', {
        style: 'currency',
        currency: 'THB',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}
```

### Date Handling
```javascript
// ALWAYS validate effective dates
function isValidEffectiveDate(date) {
    return ['2024-05-01', '2025-05-01'].includes(date);
}
```

### Error Messages
```javascript
// ALWAYS provide bilingual error messages
const errorMessages = {
    belowMinimum: {
        th: 'เงินเดือนต่ำกว่าค่าแรงขั้นต่ำ',
        en: 'Salary below minimum wage'
    },
    invalidDate: {
        th: 'วันที่มีผลบังคับใช้ไม่ถูกต้อง',
        en: 'Invalid effective date'
    }
};
```

## Anti-Patterns to Avoid
- ❌ Don't use actual days in month for calculations (always use 30)
- ❌ Don't round intermediate calculations (only final display values)
- ❌ Don't hardcode salary rates (use salaryData.js)
- ❌ Don't skip minimum wage validation
- ❌ Don't mix 2024 and 2025 rates in same calculation
- ❌ Don't forget Thai number formatting for display
- ❌ Don't use floating point comparison (use tolerance)
- ❌ Don't ignore browser compatibility for Thai fonts

---

*Use this template as the starting point for all feature PRPs in the HR Salary Calculation System.*