# CLAUDE.md

This file provides comprehensive guidance to Claude Code when working with the HR Salary Calculation System for 2025.

## Project Overview

This is a web-based HR salary calculation system for Thai organizations, designed to handle salary calculations with multiple effective dates. The system calculates employee compensation including base salary, position allowances, OT rates, and supports Thai-specific employment types.

**✅ CURRENT IMPLEMENTATION STATUS (v1.0.0)**:
- ✅ Complete salary adjustment calculator with Bootstrap UI
- ✅ Support for both 2024 (1/5/2567) and 2025 (1/5/2568) effective dates
- ✅ JSON-based data structure with 814+ salary records
- ✅ Institution type filtering (ในประเทศ/ต่างประเทศ)
- ✅ Real-time calculation with form validation
- ✅ Comprehensive test suite with validation scripts
- ✅ Responsive design with Thai-English bilingual interface

## 📅 Important Effective Dates

### Salary Adjustment Timeline
- **1 May 2024 (1/5/2567)**: First salary adjustment effective date
- **1 May 2025 (1/5/2568)**: Second salary adjustment effective date

### Implementation Requirements
- The system must support both 2024 and 2025 salary structures
- Users should be able to select which effective date to use for calculations
- Historical calculations must use the appropriate rates based on the selected date
- Salary comparisons between 2024 and 2025 rates should be available

## Core Development Philosophy

### KISS (Keep It Simple, Stupid)
- Choose straightforward HTML/CSS/JavaScript solutions over complex frameworks
- Use native browser APIs when possible
- Avoid unnecessary dependencies or build tools

### YAGNI (You Aren't Gonna Need It)
- Implement only features explicitly needed for 2025 salary calculations
- Avoid building speculative functionality for future years
- Focus on current Thai labor law requirements

### Design Principles
- **Single Responsibility**: Each function should handle one calculation type (base salary, OT, allowances)
- **Data Integrity**: All monetary calculations must be precise to 2 decimal places
- **Fail Fast**: Validate inputs immediately and show clear error messages in Thai/English
- **Accessibility**: Support both Thai and English interfaces

## 🏗️ Code Structure & Organization

### File Structure (✅ Complete Implementation)
```
new-salary-2025/
├── index.html              # ✅ Bootstrap UI with form validation
├── script.js               # ✅ Complete calculation logic & data loading
├── style.css               # ✅ Responsive design with Thai fonts
├── salaryData.json         # ✅ 814 records with dual-date support
├── salaryData.js           # ✅ JavaScript data loader (legacy support)
├── examples/               # ✅ Original implementation & examples
│   ├── index.html         # Reference implementation
│   ├── script.js          # Base calculation logic
│   ├── salaryData.js      # Legacy data format
│   └── README.md          # Documentation
├── PRPs/                   # ✅ Policy Reference Points
│   ├── comprehensive-testing.md    # Testing strategy
│   ├── enhanced-ui-controls.md     # UI enhancement guide
│   └── templates/
│       └── prp_base.md    # Template for new features
├── comprehensive-test.html # ✅ Visual test interface
├── test_validation.html    # ✅ Automated validation tests
├── validate.js            # ✅ Core validation functions
├── validate-comprehensive.js # ✅ Extended validation suite
├── test-runner.js         # ✅ Test orchestration
├── test-execution-report.md # ✅ Test results documentation
└── research/              # ✅ Data analysis & conversion
    ├── salaryData20242025.csv
    └── salaryData20242025.json
```

### JavaScript Guidelines
- **Functions should be under 50 lines** with clear, single purposes
- **Use descriptive Thai/English bilingual comments** for business logic
- **Group related functions** (e.g., all OT calculations together)
- **Maximum line length: 100 characters**

### Calculation Modules
```javascript
// Group by calculation type
const salaryCalculations = {
    base: {
        calculateMonthly: () => {},
        calculateDaily: () => {},
    },
    overtime: {
        calculateOT1_5: () => {},
        calculateOT3: () => {},
    },
    allowances: {
        positionAllowance: () => {},
        specialAllowance: () => {},
    }
};
```

## 💰 Thai Salary Calculation Rules

### Employment Types
1. **ข้าราชการ (Government Official)** - Fixed salary scales with step increases
2. **ลูกจ้าง (Government Employee)** - Contract-based with different benefit structure
3. **พนักงาน (Permanent Employee)** - Traditional employment with full benefits
4. **ลูกจ้างชั่วคราว (Task-based Contract)** - Project/task specific contracts
5. **ลูกจ้างทั่วไป (General Contract)** - Basic contract employment

### Key Calculation Components
```javascript
// Base calculations (must be precise to 2 decimals)
const monthlyRate = baseSalary;
const dailyRate = monthlyRate / 30;  // Thai standard
const hourlyRate = dailyRate / 8;    // 8-hour workday

// Overtime multipliers
const OT_REGULAR = 1.5;      // Standard OT
const OT_HOLIDAY = 3.0;      // Holiday OT
const OT_NIGHT = 2.0;        // Night shift differential
```

## 🧪 Testing & Validation (✅ Comprehensive Suite)

### ✅ Implemented Test Architecture
- **Visual Testing**: `comprehensive-test.html` - Interactive test interface
- **Automated Validation**: `test_validation.html` - Automated test runner
- **Core Validation**: `validate.js` - Core validation functions (26 tests)
- **Extended Suite**: `validate-comprehensive.js` - Complete validation (50+ tests)
- **Test Orchestration**: `test-runner.js` - Test management system
- **Results Documentation**: `test-execution-report.md` - Test outcomes

### ✅ Test Coverage Achieved
- **Data Structure Tests**: JSON validation, field completeness
- **Calculation Tests**: Salary calculations, edge cases, limits
- **UI Tests**: Form validation, user interaction, responsive design
- **Error Handling**: Invalid inputs, network failures, data corruption
- **Performance Tests**: Load times, calculation speed, memory usage
- **Cross-browser Tests**: Chrome, Firefox, Safari, Edge compatibility

### Required Validations
```javascript
// Always validate before calculations
function validateSalaryInput(amount, effectiveDate, eduInstitute) {
    if (amount < getMinimumWage(effectiveDate)) {
        throw new Error(`เงินเดือนต่ำกว่าค่าจ้างขั้นต่ำ (Below minimum wage)`);
    }
    
    const maxSalary = getMaximumSalary(effectiveDate, eduInstitute);
    if (amount > maxSalary) {
        throw new Error(`เงินเดือนเกินระดับสูงสุด (Exceeds maximum scale)`);
    }
    return true;
}

// Validate institution type
function validateInstitution(eduInstitute) {
    const validTypes = ['ในประเทศ', 'ต่างประเทศ'];
    if (!validTypes.includes(eduInstitute)) {
        throw new Error(`ประเภทสถาบันไม่ถูกต้อง (Invalid institution type)`);
    }
    return true;
}

// Validate effective date
function validateEffectiveDate(dateEffective) {
    const validDates = ['1/5/2024', '1/5/2025'];
    if (!validDates.includes(dateEffective)) {
        throw new Error(`วันที่บังคับใช้ไม่ถูกต้อง (Invalid effective date)`);
    }
    return true;
}
```

## 🎨 UI/UX Guidelines

### Bilingual Support
- Primary language: Thai
- Secondary: English (in parentheses)
- Number formatting: Use Thai number separator (comma for thousands)

### Responsive Design
```css
/* Mobile-first approach */
.container {
    width: 100%;
    max-width: 1200px;
}

/* Tablet and up */
@media (min-width: 768px) {
    .salary-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
    }
}
```

### Form Validation
- Real-time validation as user types
- Clear error messages in both languages
- Highlight invalid fields with red border
- Show calculation results immediately

### Date Selection Interface
```javascript
// Date selector implementation
const dateSelector = {
    options: [
        { value: '1/5/2024', label: '1 พ.ค. 2567 (May 1, 2024)' },
        { value: '1/5/2025', label: '1 พ.ค. 2568 (May 1, 2025)' }
    ],
    defaultSelection: '1/5/2025',  // Default to latest
    
    // Comparison mode
    compareMode: {
        enabled: false,
        showDifference: true,
        showPercentage: true
    }
};

// Institution selector
const institutionSelector = {
    options: [
        { value: 'ในประเทศ', label: 'ในประเทศ (Domestic Institution)' },
        { value: 'ต่างประเทศ', label: 'ต่างประเทศ (Foreign Institution)' }
    ],
    defaultSelection: 'ในประเทศ'
};
```

## 📊 Data Management

### Salary Data Structure (JSON Array)
```javascript
// Load and filter salary data from JSON
let salaryData;
async function loadSalaryData() {
    if (!salaryData) {
        const response = await fetch('salaryData.json');
        salaryData = await response.json();
    }
    return salaryData;
}

// Filter by multiple criteria
function filterSalaryData(effectiveDate, docNo, order, eduInstitute) {
    return salaryData.filter(record => 
        record.dateEffective === effectiveDate &&
        record.docNo === docNo &&
        record.order === order &&
        record.eduInstitute === eduInstitute
    );
}
```

### JSON Record Structure
```javascript
// Each salary record contains:
{
    "id": 1,
    "docNo": 2.1,
    "order": 1.0,
    "dateEffective": "1/5/2024",
    "yearEffective": 2024,
    "degreeFull": "วุฒิบัตรหรือหนังสืออนุมัติ...",
    "degree": "วุฒิบัตร/หนังสืออนุมัติฯ...",
    "degreeShort": "ว.ว. 4 ปี",
    "eduInstitute": "ในประเทศ",  // or "ต่างประเทศ"
    "salaryMin": 21610,
    "salaryMax": 24000,
    "salaryEarn": 2170,
    "salaryNewLimit": 25980
}
```

### Institution Types (eduInstitute)
- **"ในประเทศ" (Domestic)**: ~577 records - Thai institutions
- **"ต่างประเทศ" (Foreign)**: ~237 records - International institutions

### Data Loading Pattern
```javascript
// Recommended data loading approach
class SalaryDataManager {
    constructor() {
        this.data = null;
        this.cache = new Map();
    }

    async init() {
        try {
            const response = await fetch('salaryData.json');
            this.data = await response.json();
            console.log(`Loaded ${this.data.length} salary records`);
        } catch (error) {
            throw new Error(`Failed to load salary data: ${error.message}`);
        }
    }

    getRecords(filters) {
        const key = JSON.stringify(filters);
        if (this.cache.has(key)) {
            return this.cache.get(key);
        }

        const results = this.data.filter(record => {
            return Object.entries(filters).every(([field, value]) => 
                record[field] === value
            );
        });

        this.cache.set(key, results);
        return results;
    }
}
```

### Local Storage
- Save user preferences (language, last inputs)
- Cache frequently used calculations
- Store calculation history for current session

## 🔒 Security & Privacy

### Data Handling
- **No server-side storage** of personal salary information
- All calculations performed client-side
- Clear sensitive data on page unload
- No external API calls for salary data

### Input Sanitization
```javascript
function sanitizeAmount(input) {
    // Remove non-numeric except decimal point
    return input.replace(/[^0-9.]/g, '');
}

// Sanitize institution type input
function sanitizeInstitution(input) {
    const validTypes = ['ในประเทศ', 'ต่างประเทศ'];
    return validTypes.includes(input) ? input : 'ในประเทศ';
}
```

## 🔄 Development Workflow

### Version Control
```bash
# Feature branch naming
feature/2025-ot-calculation
feature/add-institution-types
bugfix/decimal-precision

# Commit message format
feat: Add institution type filtering to salary data
fix: Correct decimal rounding in daily rate
docs: Update JSON data structure documentation
```

### Browser Compatibility
- Target: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- Test on mobile browsers (iOS Safari, Chrome Android)
- Ensure Thai font rendering across platforms

## 📝 Documentation Requirements

### Code Comments
```javascript
/**
 * คำนวณค่าล่วงเวลา (Calculate Overtime)
 * @param {number} hourlyRate - อัตราค่าจ้างรายชั่วโมง (Hourly rate)
 * @param {number} hours - จำนวนชั่วโมง (Number of hours)
 * @param {number} multiplier - ตัวคูณ OT (OT multiplier: 1.5, 2, or 3)
 * @param {string} eduInstitute - ประเภทสถาบัน (Institution type)
 * @returns {number} ค่าล่วงเวลา (Overtime amount)
 */
function calculateOvertime(hourlyRate, hours, multiplier, eduInstitute) {
    validateInstitution(eduInstitute);
    // Implementation
}
```

### ✅ Implementation Change Log
**Version 1.0.0 - Released & Tagged**:
```javascript
// 2024-05-01: First salary adjustment implementation (effective 1 พ.ค. 2567)
// 2024-05-01: Updated minimum wage rates for 2024
// 2025-05-01: Second salary adjustment implementation (effective 1 พ.ค. 2568)
// 2025-05-01: Updated minimum wage rates for 2025
// 2025-08-22: Migrated from salaryData.js to salaryData.json format
// 2025-08-22: Added eduInstitute filtering for domestic/foreign qualifications
// 2025-08-22: ✅ COMPLETED: Bootstrap UI with responsive design
// 2025-08-22: ✅ COMPLETED: Comprehensive test suite implementation
// 2025-08-22: ✅ COMPLETED: JSON data structure with 814 salary records
// 2025-08-22: ✅ COMPLETED: Form validation with Thai-English interface
// 2025-08-22: ✅ COMPLETED: Visual and automated testing infrastructure
// 2025-08-22: ✅ COMPLETED: Cross-browser compatibility validation
// 2025-08-22: ✅ RELEASED: Version 1.0.0 tagged and committed to Git
```

## ⚡ Performance Guidelines

### Optimization Priorities
1. **Calculation accuracy** over speed
2. **Instant UI feedback** (< 100ms response)
3. **Smooth animations** for result display
4. **Efficient DOM updates** (batch where possible)

### Memory Management
```javascript
// Clear large datasets when not needed
function clearCalculationCache() {
    calculationHistory = [];
    tempResults = null;
}

// Use event delegation for dynamic elements
document.querySelector('.salary-table').addEventListener('click', handleTableClick);

// Efficient JSON filtering with caching
const filterCache = new Map();
function getCachedFilterResults(filters) {
    const key = JSON.stringify(filters);
    if (filterCache.has(key)) {
        return filterCache.get(key);
    }
    
    const results = salaryData.filter(record => 
        Object.entries(filters).every(([field, value]) => record[field] === value)
    );
    
    filterCache.set(key, results);
    return results;
}
```

## 🛠️ Common Issues & Solutions

### Decimal Precision
```javascript
// ❌ Wrong: Floating point errors
const daily = monthly / 30;  // May have precision issues

// ✅ Correct: Use proper rounding
const daily = Math.round((monthly / 30) * 100) / 100;
```

### Thai Number Formatting
```javascript
// Format numbers with Thai conventions
function formatThaiCurrency(amount) {
    return new Intl.NumberFormat('th-TH', {
        style: 'currency',
        currency: 'THB'
    }).format(amount);
}
```

### JSON Data Filtering
```javascript
// ❌ Wrong: Inefficient repeated filtering
function getQualifications(date, institution) {
    const filtered1 = salaryData.filter(r => r.dateEffective === date);
    const filtered2 = filtered1.filter(r => r.eduInstitute === institution);
    return filtered2;
}

// ✅ Correct: Single pass filtering with caching
function getQualifications(date, institution) {
    return getCachedFilterResults({
        dateEffective: date,
        eduInstitute: institution
    });
}
```

## 🚀 Quick Commands & Testing

```bash
# Start development server
python -m http.server 8000

# Open main application
http://localhost:8000

# ✅ Run comprehensive visual tests
http://localhost:8000/comprehensive-test.html

# ✅ Run automated validation tests  
http://localhost:8000/test_validation.html

# ✅ View original implementation
http://localhost:8000/examples/

# Format code
# Use VS Code formatter with Prettier

# ✅ Validate JSON data structure (814 records)
node -e "const data=require('./salaryData.json'); console.log(\`✅ Valid JSON: \${data.length} records loaded\`)"

# ✅ Check data integrity
node -e "const data=require('./salaryData.json'); console.log('2024:', data.filter(r=>r.dateEffective==='1/5/2024').length, '2025:', data.filter(r=>r.dateEffective==='1/5/2025').length)"
```

### ✅ Testing Commands
```bash
# Run all validation tests
npm test  # (if package.json exists)

# Manual test checklist
1. Open comprehensive-test.html
2. Test both 2024 and 2025 calculations
3. Verify institution type filtering
4. Check salary limit enforcement
5. Test responsive design on mobile
6. Validate Thai-English interface
```

## 📚 Support & Resources

### Thai Labor Law References
- Ministry of Labour: www.mol.go.th
- Minimum wage announcements
- OT calculation guidelines

### Internal Documentation
- `PRPs/` - Policy reference points
- `examples/` - Calculation examples
- `docs/` - Detailed specifications

### Data Structure References
- **Total Records**: ~814 salary entries
- **Date Coverage**: 1/5/2024 and 1/5/2025
- **Institution Types**: ในประเทศ (577), ต่างประเทศ (237)
- **Document Numbers**: 2.1, 4.1, etc.

---

_This document is a living guide for the 2025 salary calculation system. Update it as Thai labor laws and requirements evolve._