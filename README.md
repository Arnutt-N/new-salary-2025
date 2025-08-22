# Thai Government Salary Calculator - 2025 Edition

🚀 **Modern web-based calculator for Thai government employee salary adjustments based on educational qualifications**

[![Thai Language Support](https://img.shields.io/badge/Language-Thai%20(ไทย)-blue.svg)](https://en.wikipedia.org/wiki/Thai_language)
[![Buddhist Calendar](https://img.shields.io/badge/Calendar-Buddhist%20Era-orange.svg)](https://en.wikipedia.org/wiki/Thai_calendar)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](#license)
[![Testing](https://img.shields.io/badge/Testing-Comprehensive-brightgreen.svg)](#testing)

## 📋 Overview

This application calculates salary adjustments for Thai government employees based on their educational qualifications and effective dates. It supports both 2024 (พ.ศ. 2567) and 2025 (พ.ศ. 2568) salary structures with comprehensive data validation and Thai localization.

### ✨ Key Features

- 🇹🇭 **Full Thai Localization** - Buddhist calendar years (2567/2568) with Thai language interface
- 📅 **Multi-Date Support** - Calculate adjustments for both 1 May 2024 and 1 May 2025 effective dates
- 🏛️ **Institution Types** - Support for domestic (ในประเทศ) and foreign (ต่างประเทศ) educational institutions
- 🎓 **Comprehensive Qualifications** - 814+ salary records covering various professional certifications
- 💰 **Accurate Calculations** - Precise salary adjustments with limit enforcement per government regulations
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- 🔒 **Privacy-First** - All calculations performed client-side with no data transmission
- 🧪 **Comprehensive Testing** - Full test suite with 7-dimensional validation

## 🚀 Quick Start

### Option 1: Direct Usage
1. Download or clone this repository
2. Open `index.html` in a modern web browser
3. Select effective date (1/5/2567 or 1/5/2568)
4. Choose institution type (ในประเทศ/ต่างประเทศ)
5. Select your educational qualification
6. Enter current salary amount
7. Click "ตกลง" (Submit) to calculate adjustment

### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Then open: http://localhost:8000
```

## 🏗️ Project Structure

```
new-salary-2025/
├── 📄 index.html              # Main application interface
├── ⚙️ script.js               # Core calculation logic (OOP design)
├── 🎨 style.css               # Responsive styling
├── 📊 salaryData.json         # Salary data (814+ records)
├── 🧪 comprehensive-test.html # Complete testing suite
├── 📋 test-runner.js          # Testing framework
├── 🔧 validate.js             # Data validation utilities
├── 📝 README.md               # This documentation
├── 🚫 .gitignore              # Git exclusion rules
├── 📁 PRPs/                   # Policy Reference Points
│   ├── 📋 comprehensive-testing.md
│   ├── 🎨 enhanced-ui-controls.md
│   └── 📄 templates/
├── 📁 examples/               # Reference implementations
└── 📁 research/               # Supporting data files
```

## 💻 Technical Architecture

### Object-Oriented Design
```javascript
// Core Classes
SalaryDataManager    // Async data loading & caching
FormManager         // UI interactions & validation
```

### Key Technologies
- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **UI Framework**: Bootstrap 5.1.3
- **Enhanced Controls**: Select2 4.0.13 (with graceful fallback)
- **Data Format**: JSON with async loading
- **Testing**: Custom comprehensive test suite
- **Calendar**: Thai Buddhist Era (พ.ศ.)

### Browser Support
- ✅ Chrome 90+
- ✅ Firefox 88+  
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Android)

## 📊 Data Specifications

### Salary Data Structure
```json
{
  "id": 1,
  "docNo": 2.1,
  "order": 1.0,
  "dateEffective": "1/5/2024",
  "yearEffective": 2024,
  "degreeFull": "วุฒิบัตรหรือหนังสืออนุมัติ...",
  "degree": "วุฒิบัตร/หนังสืออนุมัติฯ...",
  "degreeShort": "ว.ว. 4 ปี",
  "eduInstitute": "ในประเทศ",
  "salaryMin": 21610,
  "salaryMax": 24000,
  "salaryEarn": 2170,
  "salaryNewLimit": 25980
}
```

### Data Distribution
- **Total Records**: 814+ salary entries
- **Domestic (ในประเทศ)**: ~577 records
- **Foreign (ต่างประเทศ)**: ~237 records  
- **Date Coverage**: 2024 (พ.ศ. 2567) and 2025 (พ.ศ. 2568)
- **Professional Categories**: Medical, dental, pharmacy, engineering, and more

## 🧪 Testing

### Comprehensive Test Suite

Run the complete testing framework:

```bash
# Open testing interface
open comprehensive-test.html

# Or run validation script
node validate-comprehensive.js
```

### Test Coverage (7 Dimensions)

1. **📊 Data Integrity** - JSON structure, field validation, data distribution
2. **💼 Business Logic** - Salary calculations, limit enforcement, edge cases
3. **🎨 UI/UX** - Form controls, responsive design, user interactions  
4. **⚡ Performance** - Load times (<500ms), calculations (<100ms)
5. **🔒 Security** - Input validation, XSS prevention, data privacy
6. **🌐 Cross-Browser** - API compatibility, feature detection
7. **🇹🇭 Localization** - Thai text, Buddhist calendar, number formatting

### Quality Metrics
- **Target**: >95% test pass rate
- **Performance**: <100ms calculation response time
- **Security**: Client-side only, no data transmission
- **Accessibility**: WCAG 2.1 AA compliance

## 🔧 Development

### Local Development Setup
```bash
# Clone repository
git clone [repository-url]
cd new-salary-2025

# Start local server (recommended for fetch API)
python -m http.server 8000

# Open browser
open http://localhost:8000
```

### Code Standards
- **KISS Principle**: Keep implementations simple and maintainable
- **YAGNI**: Implement only required features for 2024/2025 calculations
- **Thai-First**: Prioritize Thai language and cultural conventions
- **Privacy-Focused**: No external data transmission
- **Performance-Oriented**: Sub-100ms response targets

### Key Development Guidelines
- Use Thai Buddhist calendar (พ.ศ.) for all date displays
- Maintain 2-decimal precision for all monetary calculations
- Follow existing code patterns and OOP structure
- Test across multiple browsers and devices
- Validate against government salary regulations

## 📚 Usage Examples

### Basic Calculation
1. **Select Date**: เลือก "1 พฤษภาคม 2568" (1 May 2025)
2. **Institution**: เลือก "ในประเทศ" (Domestic)
3. **Qualification**: Choose from filtered dropdown
4. **Salary**: Enter current salary (e.g., 22,000 บาท)
5. **Result**: See calculated adjustment and new salary

### Expected Output
```
ผลการคำนวณ
💰 จำนวนเงินที่ได้ปรับ: 2,170 บาท
💼 อัตราเงินเดือนที่ได้รับ: 24,170 บาท
```

### Salary Limit Enforcement
When calculated salary exceeds the limit:
```
หมายเหตุ: คำนวณจำนวนเงินที่ได้ปรับ 2,170 บาท 
เมื่อรวมกับอัตราเงินเดือน 24,000 บาท แล้ว 
อัตราเงินเดือนที่ได้รับจะต้องไม่เกิน 25,980 บาท
```

## 🔒 Security & Privacy

### Data Protection
- ✅ **No External Transmission** - All calculations performed locally
- ✅ **No Storage** - Salary information not saved or cached
- ✅ **Input Validation** - Prevents XSS and injection attacks  
- ✅ **Privacy Notice** - Clear warnings about personal data
- ✅ **Client-Side Only** - No server-side processing required

### Compliance
- Thai Personal Data Protection Act (PDPA) compliant
- Government data handling regulations
- No cookies or tracking mechanisms
- Transparent calculation methodology

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch: `git checkout -b feature/your-feature`
3. Follow coding standards and test your changes
4. Run comprehensive test suite: `open comprehensive-test.html`
5. Update documentation if needed
6. Submit pull request

### Contribution Guidelines
- Maintain Thai language support and Buddhist calendar
- Follow existing code patterns (SalaryDataManager, FormManager)
- Add tests for new features
- Ensure mobile responsiveness
- Validate against government regulations

## 📖 Documentation

### Additional Resources
- `PRPs/enhanced-ui-controls.md` - UI implementation guide
- `PRPs/comprehensive-testing.md` - Testing strategy
- `test-execution-report.md` - Testing results and validation
- `CLAUDE.md` - Development guidelines and principles
- `INITIAL.md` - Original project specifications

### API Reference
```javascript
// Core Classes
const dataManager = new SalaryDataManager();
const formManager = new FormManager(dataManager);

// Key Methods
await dataManager.loadData();
const filtered = dataManager.getFilteredData(date, institution);
const qualifications = dataManager.getUniqueQualifications(date, institution);
```

## 🚀 Deployment

### Production Checklist
- [ ] Run comprehensive test suite (>95% pass rate)
- [ ] Test on all target browsers
- [ ] Validate Thai text rendering
- [ ] Confirm Buddhist calendar display
- [ ] Verify calculation accuracy
- [ ] Check responsive design
- [ ] Test offline functionality

### Hosting Options
- **Static Hosting**: GitHub Pages, Netlify, Vercel
- **CDN**: CloudFront, CloudFlare
- **Local Server**: Apache, Nginx, Python SimpleHTTPServer

## 📋 Changelog

### Version 2.0 (2025-08-22)
- ✅ Migrated from salaryData.js to salaryData.json
- ✅ Added multi-date support (2024/2025)
- ✅ Implemented institution type filtering
- ✅ Enhanced UI with dynamic form controls
- ✅ Added comprehensive testing suite
- ✅ Improved error handling and validation
- ✅ Enhanced Thai localization support

### Version 1.0 (2024)
- ✅ Initial release with basic calculation functionality
- ✅ Single date support (1/5/2024)
- ✅ Basic UI with Bootstrap integration

## 🆘 Troubleshooting

### Common Issues

**Q: Dropdown not loading qualifications**
```
A: Check browser console for errors. Ensure salaryData.json is accessible.
   Try refreshing the page or using a local server.
```

**Q: Thai text displaying as question marks**
```
A: Ensure proper UTF-8 encoding and Thai font support in browser.
   Modern browsers should handle Thai text automatically.
```

**Q: Calculations seem incorrect**
```
A: Verify input values match salary ranges in data.
   Check that effective date and institution type are selected.
```

**Q: Test suite not running**
```
A: Open comprehensive-test.html in browser with JavaScript enabled.
   Check browser console for any script loading errors.
```

### Debug Mode
```javascript
// Enable debug logging
localStorage.setItem('debug', 'true');
// Then reload the page
```

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Thai Government salary regulations and documentation
- Bootstrap team for responsive framework
- Select2 team for enhanced dropdown functionality
- Thai localization and Buddhist calendar standards
- Open source community for tools and inspiration

## 📞 Support

For issues, questions, or contributions:
- 🐛 **Bug Reports**: Use GitHub Issues
- 💡 **Feature Requests**: Create detailed GitHub Issues
- 📚 **Documentation**: Check `/PRPs/` and `/docs/` directories
- 🧪 **Testing**: Run `comprehensive-test.html` for validation

---

**Built with ❤️ for Thai government employees**  
*Supporting accurate salary calculations with modern web technology*

---

### 🏷️ Tags
`thai-government` `salary-calculator` `buddhist-calendar` `responsive-design` `javascript` `bootstrap` `select2` `testing` `localization` `privacy-focused`