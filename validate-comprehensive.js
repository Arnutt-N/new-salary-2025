/**
 * Node.js validation script for comprehensive testing
 * Pre-flight checks before running browser-based tests
 */

const fs = require('fs');

console.log('🔍 Pre-flight Validation for Comprehensive Testing');
console.log('═'.repeat(50));

let totalChecks = 0;
let passedChecks = 0;
let issues = [];

function check(name, condition, details = '') {
    totalChecks++;
    if (condition) {
        passedChecks++;
        console.log(`✅ ${name}`);
    } else {
        console.log(`❌ ${name}${details ? ' - ' + details : ''}`);
        issues.push(name);
    }
}

try {
    // 1. Validate project structure
    console.log('\n📁 Project Structure Validation:');
    check('index.html exists', fs.existsSync('index.html'));
    check('script.js exists', fs.existsSync('script.js'));
    check('salaryData.json exists', fs.existsSync('salaryData.json'));
    check('style.css exists', fs.existsSync('style.css'));
    check('test-runner.js exists', fs.existsSync('test-runner.js'));
    check('comprehensive-test.html exists', fs.existsSync('comprehensive-test.html'));
    check('PRPs directory exists', fs.existsSync('PRPs'));
    check('comprehensive-testing.md PRP exists', fs.existsSync('PRPs/comprehensive-testing.md'));

    // 2. Validate salaryData.json structure
    console.log('\n📊 JSON Data Validation:');
    let salaryData;
    try {
        const jsonContent = fs.readFileSync('salaryData.json', 'utf8');
        salaryData = JSON.parse(jsonContent);
        check('JSON parses correctly', true);
    } catch (error) {
        check('JSON parses correctly', false, error.message);
        salaryData = [];
    }

    if (salaryData.length > 0) {
        check('Has salary records', salaryData.length > 0, `Found ${salaryData.length} records`);
        check('Has minimum 814 records', salaryData.length >= 814);
        
        // Check required fields
        const required = ['id', 'docNo', 'order', 'dateEffective', 'eduInstitute', 
                         'degreeFull', 'salaryMin', 'salaryMax', 'salaryEarn', 'salaryNewLimit'];
        const hasAllFields = salaryData.every(record => 
            required.every(field => record.hasOwnProperty(field) && record[field] !== null)
        );
        check('All records have required fields', hasAllFields);

        // Check date formats
        const validDates = ['1/5/2024', '1/5/2025'];
        const datePattern = /^1\/5\/20\d{2}$/;
        const validDateFormats = salaryData.every(record => 
            validDates.includes(record.dateEffective) && datePattern.test(record.dateEffective)
        );
        check('Date formats are correct (1/5/YYYY)', validDateFormats);

        // Check institution types
        const validInstitutions = ['ในประเทศ', 'ต่างประเทศ'];
        const validInstitutionTypes = salaryData.every(record => 
            validInstitutions.includes(record.eduInstitute)
        );
        check('Institution types are valid', validInstitutionTypes);

        // Data distribution checks
        const domestic2024 = salaryData.filter(r => 
            r.dateEffective === '1/5/2024' && r.eduInstitute === 'ในประเทศ').length;
        const foreign2024 = salaryData.filter(r => 
            r.dateEffective === '1/5/2024' && r.eduInstitute === 'ต่างประเทศ').length;
        const records2025 = salaryData.filter(r => 
            r.dateEffective === '1/5/2025').length;

        check('Domestic 2024 records exist', domestic2024 > 200, `Found ${domestic2024} records`);
        check('Foreign 2024 records exist', foreign2024 > 100, `Found ${foreign2024} records`);
        check('2025 records exist', records2025 > 400, `Found ${records2025} records`);

        console.log(`\n📈 Data Distribution:`);
        console.log(`   Domestic 2024: ${domestic2024} records`);
        console.log(`   Foreign 2024: ${foreign2024} records`);
        console.log(`   Total 2025: ${records2025} records`);
    }

    // 3. Validate HTML structure
    console.log('\n🌐 HTML Structure Validation:');
    try {
        const htmlContent = fs.readFileSync('index.html', 'utf8');
        const testHtmlContent = fs.readFileSync('comprehensive-test.html', 'utf8');
        
        check('index.html contains form elements', 
            htmlContent.includes('dateEffectiveSelect') && 
            htmlContent.includes('eduInstitute') && 
            htmlContent.includes('degreeSelect'));
        
        check('test.html contains test framework', 
            testHtmlContent.includes('test-runner.js') && 
            testHtmlContent.includes('testConsole'));
        
        check('Bootstrap CSS included', htmlContent.includes('bootstrap'));
        check('Select2 CSS included', htmlContent.includes('select2'));
        
    } catch (error) {
        check('HTML files readable', false, error.message);
    }

    // 4. Validate JavaScript structure
    console.log('\n⚙️ JavaScript Structure Validation:');
    try {
        const scriptContent = fs.readFileSync('script.js', 'utf8');
        const testRunnerContent = fs.readFileSync('test-runner.js', 'utf8');
        
        check('script.js contains core classes', 
            scriptContent.includes('SalaryDataManager') && 
            scriptContent.includes('FormManager'));
        
        check('test-runner.js contains test functions', 
            testRunnerContent.includes('testJSONStructure') && 
            testRunnerContent.includes('runComprehensiveTests'));
        
        check('Async/await patterns used', 
            scriptContent.includes('async') && scriptContent.includes('await'));
        
    } catch (error) {
        check('JavaScript files readable', false, error.message);
    }

    // 5. Test Framework Validation
    console.log('\n🧪 Test Framework Validation:');
    try {
        const testRunnerContent = fs.readFileSync('test-runner.js', 'utf8');
        
        // Check test categories
        const testCategories = [
            'dataIntegrity', 'businessLogic', 'ui', 'performance', 
            'security', 'crossBrowser', 'localization'
        ];
        
        testCategories.forEach(category => {
            check(`${category} tests included`, testRunnerContent.includes(category));
        });
        
        check('Test result tracking implemented', 
            testRunnerContent.includes('testResults') && 
            testRunnerContent.includes('generateTestReport'));
        
    } catch (error) {
        check('Test runner validation failed', false, error.message);
    }

} catch (error) {
    console.error('❌ Validation script failed:', error.message);
    process.exit(1);
}

// Generate summary
console.log('\n📋 VALIDATION SUMMARY');
console.log('═'.repeat(50));
const passRate = ((passedChecks / totalChecks) * 100).toFixed(1);
console.log(`📊 Checks: ${passedChecks}/${totalChecks} passed (${passRate}%)`);

if (issues.length > 0) {
    console.log('\n🚨 Issues to address:');
    issues.forEach((issue, index) => {
        console.log(`  ${index + 1}. ${issue}`);
    });
}

console.log('\n🎯 Next Steps:');
if (passedChecks === totalChecks) {
    console.log('✅ All validations passed!');
    console.log('🚀 Ready to run comprehensive testing in browser');
    console.log('📝 Open comprehensive-test.html to begin testing');
} else if (passRate >= 80) {
    console.log('⚠️  Most validations passed, minor issues to fix');
    console.log('🔧 Address the issues above before testing');
} else {
    console.log('❌ Major issues found, fix before proceeding');
    console.log('🛠️  Review project structure and data files');
}

console.log('\n🔗 Files for testing:');
console.log('   📄 comprehensive-test.html - Browser test runner');
console.log('   📄 test-runner.js - Test implementation');
console.log('   📄 validate-comprehensive.js - This validation script');
console.log('   📄 PRPs/comprehensive-testing.md - Testing strategy PRP');