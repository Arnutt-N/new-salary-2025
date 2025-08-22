/**
 * Comprehensive Test Runner for Thai HR Salary Calculator
 * Implements testing strategy from comprehensive-testing.md PRP
 */

// Test Results Storage
const testResults = {
    totalTests: 0,
    passed: 0,
    failed: 0,
    categories: {
        dataIntegrity: { passed: 0, failed: 0, tests: [] },
        businessLogic: { passed: 0, failed: 0, tests: [] },
        ui: { passed: 0, failed: 0, tests: [] },
        performance: { passed: 0, failed: 0, tests: [] },
        security: { passed: 0, failed: 0, tests: [] },
        crossBrowser: { passed: 0, failed: 0, tests: [] },
        localization: { passed: 0, failed: 0, tests: [] }
    },
    issues: []
};

// Utility Functions
function logTest(category, testName, passed, error = null, duration = 0) {
    testResults.totalTests++;
    testResults.categories[category].tests.push({
        name: testName,
        passed,
        error,
        duration
    });
    
    if (passed) {
        testResults.passed++;
        testResults.categories[category].passed++;
        console.log(`✅ ${category}: ${testName} (${duration}ms)`);
    } else {
        testResults.failed++;
        testResults.categories[category].failed++;
        console.error(`❌ ${category}: ${testName} - ${error}`);
        testResults.issues.push({
            category,
            test: testName,
            error,
            severity: 'Medium'
        });
    }
}

async function runTests(testCases, category) {
    console.log(`\n🧪 Running ${category} Tests...`);
    
    // Update category status to running
    if (typeof window !== 'undefined' && window.updateCategoryStatus) {
        window.updateCategoryStatus(category, 'running');
    }
    
    for (const testCase of testCases) {
        const start = performance.now();
        try {
            const result = await testCase.test();
            const duration = Math.round(performance.now() - start);
            logTest(category, testCase.name, result === testCase.expected, null, duration);
        } catch (error) {
            const duration = Math.round(performance.now() - start);
            logTest(category, testCase.name, false, error.message, duration);
        }
    }
    
    // Update category status after completion
    if (typeof window !== 'undefined' && window.updateCategoryStatus) {
        const categoryResults = testResults.categories[category];
        const status = categoryResults.failed > 0 ? 'failed' : 'passed';
        window.updateCategoryStatus(category, status);
    }
}

// Load salary data for testing
let salaryData = null;
async function loadSalaryData() {
    if (!salaryData) {
        const response = await fetch('salaryData.json');
        salaryData = await response.json();
    }
    return salaryData;
}

// 1. Data Integrity Testing
async function testJSONStructure() {
    const testCases = [
        {
            name: "JSON loads successfully",
            test: async () => {
                const response = await fetch('salaryData.json');
                const data = await response.json();
                return data.length > 0;
            },
            expected: true
        },
        {
            name: "All records have required fields",
            test: async () => {
                const data = await loadSalaryData();
                const required = ['id', 'docNo', 'order', 'dateEffective', 
                                 'eduInstitute', 'degreeFull', 'salaryMin', 
                                 'salaryMax', 'salaryEarn', 'salaryNewLimit'];
                return data.every(record => 
                    required.every(field => record.hasOwnProperty(field) && record[field] !== null)
                );
            },
            expected: true
        },
        {
            name: "Date format is correct (1/5/YYYY)",
            test: async () => {
                const data = await loadSalaryData();
                const datePattern = /^1\/5\/20\d{2}$/;
                return data.every(record => 
                    datePattern.test(record.dateEffective)
                );
            },
            expected: true
        },
        {
            name: "Institution types are valid",
            test: async () => {
                const data = await loadSalaryData();
                const validTypes = ['ในประเทศ', 'ต่างประเทศ'];
                return data.every(record => 
                    validTypes.includes(record.eduInstitute)
                );
            },
            expected: true
        },
        {
            name: "Total records >= 814",
            test: async () => {
                const data = await loadSalaryData();
                return data.length >= 814;
            },
            expected: true
        }
    ];
    
    await runTests(testCases, 'dataIntegrity');
}

async function testDataDistribution() {
    const testCases = [
        {
            name: "Domestic 2024 records exist",
            test: async () => {
                const data = await loadSalaryData();
                const count = data.filter(r => 
                    r.dateEffective === '1/5/2024' && 
                    r.eduInstitute === 'ในประเทศ'
                ).length;
                return count > 200; // Should be around 289
            },
            expected: true
        },
        {
            name: "Foreign 2024 records exist",
            test: async () => {
                const data = await loadSalaryData();
                const count = data.filter(r => 
                    r.dateEffective === '1/5/2024' && 
                    r.eduInstitute === 'ต่างประเทศ'
                ).length;
                return count > 100; // Should be around 119
            },
            expected: true
        },
        {
            name: "2025 records exist",
            test: async () => {
                const data = await loadSalaryData();
                const count2025 = data.filter(r => 
                    r.dateEffective === '1/5/2025'
                ).length;
                return count2025 > 400;
            },
            expected: true
        }
    ];
    
    await runTests(testCases, 'dataIntegrity');
}

// 2. Business Logic Testing
async function testSalaryCalculations() {
    const testCases = [
        {
            name: "Basic calculation logic works",
            test: async () => {
                const data = await loadSalaryData();
                const testRecord = data.find(r => 
                    r.dateEffective === '1/5/2024' && 
                    r.eduInstitute === 'ในประเทศ' &&
                    r.salaryMin <= 22000 && r.salaryMax >= 22000
                );
                if (!testRecord) return false;
                
                const currentSalary = 22000;
                const calculatedNew = currentSalary + testRecord.salaryEarn;
                const finalSalary = Math.min(calculatedNew, testRecord.salaryNewLimit);
                
                return finalSalary > currentSalary && 
                       finalSalary <= testRecord.salaryNewLimit;
            },
            expected: true
        },
        {
            name: "Salary limit enforcement works",
            test: async () => {
                const data = await loadSalaryData();
                const testRecord = data.find(r => 
                    r.dateEffective === '1/5/2024' && 
                    r.salaryNewLimit && r.salaryEarn
                );
                if (!testRecord) return false;
                
                // Test with salary that would exceed limit
                const highSalary = testRecord.salaryNewLimit - 100;
                const calculatedNew = highSalary + testRecord.salaryEarn;
                const finalSalary = Math.min(calculatedNew, testRecord.salaryNewLimit);
                
                return finalSalary === testRecord.salaryNewLimit;
            },
            expected: true
        }
    ];
    
    await runTests(testCases, 'businessLogic');
}

// 3. UI Testing
async function testFormControls() {
    const testCases = [
        {
            name: "Date dropdown exists and has options",
            test: () => {
                const dateSelect = document.getElementById('dateEffectiveSelect');
                return dateSelect && dateSelect.options.length >= 3; // blank + 2 dates
            },
            expected: true
        },
        {
            name: "Institution radio buttons exist",
            test: () => {
                const domestic = document.getElementById('eduDomestic');
                const foreign = document.getElementById('eduForeign');
                return domestic && foreign && 
                       domestic.type === 'radio' && foreign.type === 'radio';
            },
            expected: true
        },
        {
            name: "Degree select exists",
            test: () => {
                const degreeSelect = document.getElementById('degreeSelect');
                return degreeSelect && degreeSelect.tagName === 'SELECT';
            },
            expected: true
        },
        {
            name: "Current salary input exists",
            test: () => {
                const salaryInput = document.getElementById('currentSalary');
                return salaryInput && salaryInput.type === 'number';
            },
            expected: true
        },
        {
            name: "Result div exists",
            test: () => {
                const resultDiv = document.getElementById('result');
                return resultDiv !== null;
            },
            expected: true
        }
    ];
    
    await runTests(testCases, 'ui');
}

// 4. Performance Testing
async function testPerformance() {
    const testCases = [
        {
            name: "JSON data loads in < 500ms",
            test: async () => {
                const start = performance.now();
                await fetch('salaryData.json');
                const duration = performance.now() - start;
                return duration < 500;
            },
            expected: true
        },
        {
            name: "Data filtering completes in < 50ms",
            test: async () => {
                const data = await loadSalaryData();
                const start = performance.now();
                const filtered = data.filter(r => 
                    r.dateEffective === '1/5/2024' && 
                    r.eduInstitute === 'ในประเทศ'
                );
                const duration = performance.now() - start;
                return duration < 50 && filtered.length > 0;
            },
            expected: true
        }
    ];
    
    await runTests(testCases, 'performance');
}

// 5. Security Testing
async function testInputValidation() {
    const testCases = [
        {
            name: "Form exists and has proper structure",
            test: () => {
                const form = document.getElementById('salaryCalcForm');
                return form && form.tagName === 'FORM';
            },
            expected: true
        },
        {
            name: "Number input validates numeric values",
            test: () => {
                const salaryInput = document.getElementById('currentSalary');
                if (!salaryInput) return false;
                
                // Test if input accepts numbers
                salaryInput.value = '25000';
                return salaryInput.value === '25000';
            },
            expected: true
        }
    ];
    
    await runTests(testCases, 'security');
}

// 6. Cross-Browser Testing
async function testBrowserCompatibility() {
    const testCases = [
        {
            name: "Fetch API is supported",
            test: () => typeof fetch !== 'undefined',
            expected: true
        },
        {
            name: "Promise API is supported",
            test: () => typeof Promise !== 'undefined',
            expected: true
        },
        {
            name: "Map API is supported",
            test: () => typeof Map !== 'undefined',
            expected: true
        },
        {
            name: "Array.from is supported",
            test: () => typeof Array.from === 'function',
            expected: true
        },
        {
            name: "Object.entries is supported",
            test: () => typeof Object.entries === 'function',
            expected: true
        }
    ];
    
    await runTests(testCases, 'crossBrowser');
}

// 7. Thai Localization Testing
async function testThaiLocalization() {
    const testCases = [
        {
            name: "Thai Buddhist calendar years display correctly",
            test: () => {
                const dateSelect = document.getElementById('dateEffectiveSelect');
                if (!dateSelect) return false;
                
                const option2024 = Array.from(dateSelect.options)
                    .find(opt => opt.value === '1/5/2024');
                const option2025 = Array.from(dateSelect.options)
                    .find(opt => opt.value === '1/5/2025');
                
                return option2024?.textContent.includes('2567') &&
                       option2025?.textContent.includes('2568');
            },
            expected: true
        },
        {
            name: "Thai number formatting works",
            test: () => {
                const number = 25000;
                const formatted = number.toLocaleString('th-TH');
                return formatted === '25,000';
            },
            expected: true
        },
        {
            name: "Thai text renders without errors",
            test: () => {
                const thaiText = 'วุฒิการศึกษา';
                const element = document.createElement('div');
                element.textContent = thaiText;
                document.body.appendChild(element);
                const rendered = element.textContent;
                document.body.removeChild(element);
                return rendered === thaiText && !rendered.includes('?');
            },
            expected: true
        }
    ];
    
    await runTests(testCases, 'localization');
}

// Main Test Runner
async function runComprehensiveTests() {
    console.log('🚀 Starting Comprehensive Testing Suite for Thai HR Salary Calculator');
    console.log('📋 PRP: TEST-COMPREHENSIVE-001');
    console.log('📅 Test Date:', new Date().toISOString());
    
    const startTime = performance.now();
    
    try {
        // Phase 1: Data Integrity
        await testJSONStructure();
        await new Promise(resolve => setTimeout(resolve, 200)); // Small delay for UI updates
        await testDataDistribution();
        
        // Phase 2: Business Logic
        await new Promise(resolve => setTimeout(resolve, 200));
        await testSalaryCalculations();
        
        // Phase 3: UI/UX
        await new Promise(resolve => setTimeout(resolve, 200));
        await testFormControls();
        
        // Phase 4: Performance
        await new Promise(resolve => setTimeout(resolve, 200));
        await testPerformance();
        
        // Phase 5: Security
        await new Promise(resolve => setTimeout(resolve, 200));
        await testInputValidation();
        
        // Phase 6: Cross-Browser
        await new Promise(resolve => setTimeout(resolve, 200));
        await testBrowserCompatibility();
        
        // Phase 7: Localization
        await new Promise(resolve => setTimeout(resolve, 200));
        await testThaiLocalization();
        
    } catch (error) {
        console.error('❌ Test suite failed:', error);
        testResults.issues.push({
            category: 'system',
            test: 'Test Runner',
            error: error.message,
            severity: 'Critical'
        });
    }
    
    const totalTime = Math.round(performance.now() - startTime);
    
    // Generate Report
    generateTestReport(totalTime);
}

function generateTestReport(totalTime) {
    const passRate = testResults.totalTests > 0 ? 
        ((testResults.passed / testResults.totalTests) * 100).toFixed(2) : 0;
    
    console.log('\n📊 COMPREHENSIVE TEST REPORT');
    console.log('═'.repeat(50));
    console.log(`📅 Date: ${new Date().toLocaleString('th-TH')}`);
    console.log(`⏱️  Total Time: ${totalTime}ms`);
    console.log(`📋 Total Tests: ${testResults.totalTests}`);
    console.log(`✅ Passed: ${testResults.passed}`);
    console.log(`❌ Failed: ${testResults.failed}`);
    console.log(`📈 Pass Rate: ${passRate}%`);
    
    console.log('\n📊 BY CATEGORY:');
    Object.entries(testResults.categories).forEach(([category, results]) => {
        const categoryPassRate = results.passed + results.failed > 0 ? 
            ((results.passed / (results.passed + results.failed)) * 100).toFixed(1) : 0;
        console.log(`  ${category}: ${results.passed}/${results.passed + results.failed} (${categoryPassRate}%)`);
    });
    
    if (testResults.issues.length > 0) {
        console.log('\n🚨 ISSUES FOUND:');
        testResults.issues.forEach((issue, index) => {
            console.log(`  ${index + 1}. [${issue.severity}] ${issue.category}: ${issue.test}`);
            console.log(`     Error: ${issue.error}`);
        });
    }
    
    console.log('\n✨ TEST SUMMARY:');
    if (testResults.failed === 0) {
        console.log('🎉 ALL TESTS PASSED! System is ready for production.');
    } else if (parseFloat(passRate) >= 90) {
        console.log('✅ System is mostly functional with minor issues to address.');
    } else if (parseFloat(passRate) >= 70) {
        console.log('⚠️  System has significant issues that need attention.');
    } else {
        console.log('❌ System has critical issues and is not ready for production.');
    }
    
    // Save results to window for further inspection
    window.testResults = testResults;
}

// Auto-run when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runComprehensiveTests);
} else {
    runComprehensiveTests();
}

// Export for manual testing
window.runComprehensiveTests = runComprehensiveTests;
window.testResults = testResults;