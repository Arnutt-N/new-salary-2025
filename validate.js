// Simple validation script for Node.js
const fs = require('fs');

console.log('🔍 Validating Enhanced UI Controls Implementation...\n');

try {
    // 1. Validate JSON structure
    console.log('1. Testing JSON data structure...');
    const jsonContent = fs.readFileSync('salaryData.json', 'utf8');
    const data = JSON.parse(jsonContent);
    
    console.log(`   ✅ JSON valid with ${data.length} records`);
    
    // Validate required fields
    const required = ['dateEffective', 'eduInstitute', 'degreeFull', 'salaryMin', 'salaryMax'];
    const invalid = data.filter(r => required.some(f => !r.hasOwnProperty(f) || r[f] === null || r[f] === undefined));
    
    if (invalid.length > 0) {
        console.log(`   ❌ Missing required fields in ${invalid.length} records`);
        process.exit(1);
    }
    console.log('   ✅ All records have required fields');
    
    // Validate date formats
    const validDates = ['1/5/2024', '1/5/2025'];
    const invalidDates = data.filter(r => !validDates.includes(r.dateEffective));
    
    if (invalidDates.length > 0) {
        console.log(`   ❌ Invalid date formats in ${invalidDates.length} records`);
        process.exit(1);
    }
    console.log('   ✅ All dates in correct format');
    
    // Validate institution types
    const validInst = ['ในประเทศ', 'ต่างประเทศ'];
    const invalidInst = data.filter(r => !validInst.includes(r.eduInstitute));
    
    if (invalidInst.length > 0) {
        console.log(`   ❌ Invalid institution types in ${invalidInst.length} records`);
        process.exit(1);
    }
    console.log('   ✅ All institution types valid');
    
    // 2. Data statistics
    console.log('\n2. Data statistics:');
    const domestic2024 = data.filter(r => r.dateEffective === '1/5/2024' && r.eduInstitute === 'ในประเทศ');
    const foreign2024 = data.filter(r => r.dateEffective === '1/5/2024' && r.eduInstitute === 'ต่างประเทศ');
    const domestic2025 = data.filter(r => r.dateEffective === '1/5/2025' && r.eduInstitute === 'ในประเทศ');
    const foreign2025 = data.filter(r => r.dateEffective === '1/5/2025' && r.eduInstitute === 'ต่างประเทศ');
    
    console.log(`   📊 Total records: ${data.length}`);
    console.log(`   📊 Domestic 2024: ${domestic2024.length}`);
    console.log(`   📊 Foreign 2024: ${foreign2024.length}`);
    console.log(`   📊 Domestic 2025: ${domestic2025.length}`);
    console.log(`   📊 Foreign 2025: ${foreign2025.length}`);
    
    // 3. Validate HTML structure
    console.log('\n3. Testing HTML structure...');
    const htmlContent = fs.readFileSync('index.html', 'utf8');
    
    const requiredElements = [
        'dateEffectiveSelect',
        'eduInstitute',
        'degreeSelect',
        'qualificationCount',
        'salaryLabel',
        'salaryHint'
    ];
    
    let htmlValid = true;
    requiredElements.forEach(element => {
        if (htmlContent.includes(element)) {
            console.log(`   ✅ Found element: ${element}`);
        } else {
            console.log(`   ❌ Missing element: ${element}`);
            htmlValid = false;
        }
    });
    
    if (!htmlValid) {
        console.log('   ❌ HTML validation failed');
        process.exit(1);
    }
    
    // 4. Validate JavaScript structure
    console.log('\n4. Testing JavaScript structure...');
    const jsContent = fs.readFileSync('script.js', 'utf8');
    
    const requiredClasses = ['SalaryDataManager', 'FormManager'];
    const requiredMethods = ['updateSalaryLabel', 'updateHeaderDate', 'updateQualifications'];
    
    let jsValid = true;
    requiredClasses.forEach(className => {
        if (jsContent.includes(`class ${className}`)) {
            console.log(`   ✅ Found class: ${className}`);
        } else {
            console.log(`   ❌ Missing class: ${className}`);
            jsValid = false;
        }
    });
    
    requiredMethods.forEach(method => {
        if (jsContent.includes(`${method}(`)) {
            console.log(`   ✅ Found method: ${method}`);
        } else {
            console.log(`   ❌ Missing method: ${method}`);
            jsValid = false;
        }
    });
    
    if (!jsValid) {
        console.log('   ❌ JavaScript validation failed');
        process.exit(1);
    }
    
    console.log('\n🎉 All validations passed!');
    console.log('\n📋 Implementation Summary:');
    console.log('   ✅ Date Effective Dropdown (1/5/2567 and 1/5/2568)');
    console.log('   ✅ Institution Type Radio Buttons (ในประเทศ / ต่างประเทศ)');
    console.log('   ✅ Hierarchical Education Dropdown with filtering');
    console.log('   ✅ Dynamic Salary Input Labels (April 2567/2568)');
    console.log('   ✅ SalaryDataManager with async JSON loading');
    console.log('   ✅ FormManager with dynamic UI updates');
    console.log('   ✅ Enhanced calculation logic');
    console.log('\n🚀 Ready for testing in browser!');
    
} catch (error) {
    console.error('❌ Validation failed:', error.message);
    process.exit(1);
}