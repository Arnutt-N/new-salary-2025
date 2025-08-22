/**
 * Enhanced Thai Salary Calculator - 2025 Version
 * Support for multiple effective dates and institution types
 * Dynamic form controls with async JSON data loading
 */

// SalaryDataManager Class - Handles async data loading and filtering
class SalaryDataManager {
    constructor() {
        this.data = null;
        this.cache = new Map();
    }

    async loadData() {
        try {
            if (!this.data) {
                const response = await fetch('salaryData.json');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                this.data = await response.json();
                console.log(`✅ Loaded ${this.data.length} salary records`);
            }
            return this.data;
        } catch (error) {
            console.error('❌ Failed to load salary data:', error);
            throw error;
        }
    }

    getFilteredData(dateEffective, eduInstitute) {
        const cacheKey = `${dateEffective}_${eduInstitute}`;
        
        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        const filtered = this.data.filter(record => 
            record.dateEffective === dateEffective &&
            record.eduInstitute === eduInstitute
        );

        this.cache.set(cacheKey, filtered);
        return filtered;
    }

    getUniqueQualifications(dateEffective, eduInstitute) {
        const filtered = this.getFilteredData(dateEffective, eduInstitute);
        
        // Create unique qualifications using degreeFull as the key
        // Keep track of the first occurrence to preserve original ordering data
        const uniqueMap = new Map();
        filtered.forEach(item => {
            if (!uniqueMap.has(item.degreeFull)) {
                uniqueMap.set(item.degreeFull, {
                    value: item.degreeFull,
                    text: item.degree,
                    short: item.degreeShort,
                    docNo: item.docNo,
                    order: item.order,
                    id: item.id
                });
            }
        });
        
        // Convert map to array and sort by document structure
        const unique = Array.from(uniqueMap.values());
        return unique.sort((a, b) => {
            // First sort by docNo (document number)
            if (a.docNo !== b.docNo) {
                return a.docNo - b.docNo;
            }
            // Then sort by order within the same document
            if (a.order !== b.order) {
                return a.order - b.order;
            }
            // Finally sort by ID as tiebreaker
            return a.id - b.id;
        });
    }
}

// FormManager Class - Handles all form interactions and UI updates
class FormManager {
    constructor(dataManager) {
        this.dataManager = dataManager;
        this.elements = {
            dateSelect: document.getElementById('dateEffectiveSelect'),
            eduRadios: document.querySelectorAll('input[name="eduInstitute"]'),
            degreeSelect: document.getElementById('degreeSelect'),
            currentSalary: document.getElementById('currentSalary'),
            salaryLabel: document.getElementById('salaryLabel'),
            resultDiv: document.getElementById('result')
        };
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Date change handler
        this.elements.dateSelect.addEventListener('change', () => {
            this.updateQualifications();
            this.updateSalaryLabel();
            this.clearResults();
        });

        // Institution type change handler
        this.elements.eduRadios.forEach(radio => {
            radio.addEventListener('change', () => {
                this.updateQualifications();
                this.clearResults();
            });
        });

        // Form submission handler
        document.getElementById('salaryCalcForm')
                .addEventListener('submit', this.handleSubmit.bind(this));
    }

    updateQualifications() {
        const dateEffective = this.elements.dateSelect.value;
        const eduInstitute = this.getSelectedInstitution();

        if (!dateEffective || !eduInstitute) {
            this.disableDegreeSelect();
            return;
        }

        try {
            const qualifications = this.dataManager.getUniqueQualifications(
                dateEffective, eduInstitute
            );
            console.log(`Found ${qualifications.length} unique qualifications for ${dateEffective}, ${eduInstitute}`);
            this.populateDegreeSelect(qualifications);
        } catch (error) {
            console.error('Error updating qualifications:', error);
            this.showError('เกิดข้อผิดพลาดในการโหลดข้อมูลคุณวุฒิ: ' + error.message);
        }
    }

    populateDegreeSelect(qualifications) {
        const select = this.elements.degreeSelect;
        select.innerHTML = '<option value="">เลือกวุฒิการศึกษาที่บรรจุ หรือวุฒิในตำแหน่งปัจจุบัน</option>';
        
        qualifications.forEach(qual => {
            const option = document.createElement('option');
            option.value = qual.value;
            option.textContent = qual.text;
            option.title = qual.value; // Full description on hover
            select.appendChild(option);
        });

        select.disabled = false;
        
        // Initialize Select2 with error handling
        this.initializeSelect2(select);
    }

    initializeSelect2(select) {
        // Safely initialize Select2 with fallback
        if (typeof $ !== 'undefined' && typeof $.fn.select2 !== 'undefined') {
            try {
                // Destroy existing Select2 if present
                if ($(select).hasClass('select2-hidden-accessible')) {
                    $(select).select2('destroy');
                }
                
                // Initialize Select2 with safe configuration
                $(select).select2({
                    placeholder: "เลือกวุฒิการศึกษาที่บรรจุ หรือวุฒิในตำแหน่งปัจจุบัน",
                    allowClear: true,
                    width: '100%',
                    templateResult: function (data) {
                        if (!data.id) { 
                            return data.text; 
                        }
                        return $('<span>').text(data.text).css({
                            'white-space': 'normal',
                            'word-wrap': 'break-word',
                            'display': 'block',
                            'padding': '2px 0'
                        });
                    },
                    templateSelection: function (data) {
                        return data.text || data.id;
                    }
                });
                
                console.log('✅ Select2 initialized successfully');
            } catch (error) {
                console.warn('⚠️ Select2 initialization failed:', error.message);
                console.log('📝 Using native dropdown instead');
            }
        } else {
            console.log('📝 Select2 not available, using native dropdown');
        }
    }

    getSelectedInstitution() {
        const checked = document.querySelector('input[name="eduInstitute"]:checked');
        return checked ? checked.value : null;
    }

    updateHeaderDate() {
        const dateEffective = this.elements.dateSelect.value;
        const dateMap = {
            '1/5/2024': '1 พฤษภาคม 2567',
            '1/5/2025': '1 พฤษภาคม 2568'
        };
        
        if (dateEffective && dateMap[dateEffective]) {
            this.elements.pageHeader.textContent = `🚀 คำนวณอัตราเงินเดือนที่ได้รับเพิ่มขึ้นตามคุณวุฒิ ณ ${dateMap[dateEffective]}`;
        }
    }

    updateSalaryLabel() {
        const dateEffective = this.elements.dateSelect.value;
        const salaryLabelMap = {
            '1/5/2024': {
                label: 'อัตราเงินเดือน ณ 1 เมษายน 2567',
                placeholder: 'ระบุอัตราเงินเดือน ณ 1 เม.ย. 2567'
            },
            '1/5/2025': {
                label: 'อัตราเงินเดือน ณ 1 เมษายน 2568',
                placeholder: 'ระบุอัตราเงินเดือน ณ 1 เม.ย. 2568'
            }
        };

        if (dateEffective && salaryLabelMap[dateEffective]) {
            const config = salaryLabelMap[dateEffective];
            this.elements.salaryLabel.textContent = config.label;
            this.elements.currentSalary.placeholder = config.placeholder;
        } else {
            // Default label when no date is selected
            this.elements.salaryLabel.textContent = 'อัตราเงินเดือน';
            this.elements.currentSalary.placeholder = 'ระบุอัตราเงินเดือนปัจจุบัน';
        }
    }

    // Removed updateQualificationCount - no longer needed

    disableDegreeSelect() {
        this.elements.degreeSelect.innerHTML = 
            '<option value="">เลือกวุฒิการศึกษาที่บรรจุ หรือวุฒิในตำแหน่งปัจจุบัน</option>';
        this.elements.degreeSelect.disabled = true;
    }

    clearResults() {
        this.elements.resultDiv.innerHTML = '';
    }

    async handleSubmit(event) {
        event.preventDefault();
        
        const dateEffective = this.elements.dateSelect.value;
        const eduInstitute = this.getSelectedInstitution();
        const selectedDegree = this.elements.degreeSelect.value;
        const currentSalary = parseFloat(this.elements.currentSalary.value);

        if (!this.validateInputs(dateEffective, eduInstitute, selectedDegree, currentSalary)) {
            return;
        }

        try {
            const result = this.calculateSalary(dateEffective, eduInstitute, selectedDegree, currentSalary);
            this.displayResult(result);
        } catch (error) {
            console.error('Calculation error:', error);
            this.showError('เกิดข้อผิดพลาดในการคำนวณ กรุณาลองใหม่อีกครั้ง');
        }
    }

    calculateSalary(dateEffective, eduInstitute, selectedDegree, currentSalary) {
        const matchingData = this.dataManager.data.find(item =>
            item.dateEffective === dateEffective &&
            item.eduInstitute === eduInstitute &&
            item.degreeFull === selectedDegree &&
            currentSalary >= item.salaryMin &&
            currentSalary <= item.salaryMax
        );

        if (!matchingData) {
            throw new Error('No matching salary data found');
        }

        let salaryEarn = matchingData.salaryEarn;
        let newSalary = currentSalary + salaryEarn;
        let noticeMessage = "";

        if (newSalary > matchingData.salaryNewLimit) {
            noticeMessage = `หมายเหตุ : คำนวณจำนวนเงินที่ได้ปรับ ${salaryEarn.toLocaleString('th-TH')} บาท เมื่อรวมกับอัตราเงินเดือน ${currentSalary.toLocaleString('th-TH')} บาท แล้ว อัตราเงินเดือนที่ได้รับจะต้องไม่เกิน ${matchingData.salaryNewLimit.toLocaleString('th-TH')} บาท`;
            newSalary = matchingData.salaryNewLimit;
            salaryEarn = matchingData.salaryNewLimit - currentSalary;
        }

        return {
            salaryEarn,
            newSalary,
            noticeMessage,
            effectiveDate: dateEffective,
            institution: eduInstitute
        };
    }

    displayResult(result) {
        this.elements.resultDiv.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">ผลการคำนวณ</h5>
                    <div style="line-height: 2;">
                        <p><strong>💰 จำนวนเงินที่ได้ปรับ:</strong> ${result.salaryEarn.toLocaleString('th-TH')} บาท</p>
                        <p><strong>💼 อัตราเงินเดือนที่ได้รับ:</strong> ${result.newSalary.toLocaleString('th-TH')} บาท</p>
                        ${result.noticeMessage ? `<div class="alert alert-info mt-3">${result.noticeMessage}</div>` : ''}
                    </div>
                </div>
            </div>
        `;
    }

    validateInputs(dateEffective, eduInstitute, selectedDegree, currentSalary) {
        if (!dateEffective) {
            this.showError('กรุณาเลือกวันที่มีผลบังคับใช้');
            return false;
        }
        if (!eduInstitute) {
            this.showError('กรุณาเลือกประเภทสถานศึกษา');
            return false;
        }
        if (!selectedDegree) {
            this.showError('กรุณาเลือกวุฒิการศึกษา');
            return false;
        }
        if (!currentSalary || currentSalary <= 0) {
            this.showError('กรุณาระบุอัตราเงินเดือนปัจจุบัน');
            return false;
        }
        return true;
    }

    showError(message) {
        this.elements.resultDiv.innerHTML = `
            <div class="alert alert-danger" role="alert">
                <strong>ข้อผิดพลาด:</strong> ${message}
            </div>
        `;
    }

    resetForm() {
        document.getElementById('salaryCalcForm').reset();
        document.getElementById('dateEffectiveSelect').value = '';
        document.getElementById('eduDomestic').checked = true;
        this.updateQualifications();
        this.updateSalaryLabel();
        this.clearResults();
    }
}

// Application initialization
document.addEventListener('DOMContentLoaded', async () => {
    try {
        // Initialize data manager and load data
        const dataManager = new SalaryDataManager();
        await dataManager.loadData();
        
        // Initialize form manager
        const formManager = new FormManager(dataManager);
        
        // Set default values and trigger initial load
        document.getElementById('dateEffectiveSelect').value = '';
        document.getElementById('eduDomestic').checked = true;
        
        console.log('🔄 Initializing form with defaults...');
        formManager.updateQualifications();
        formManager.updateSalaryLabel();
        
        // Initialize clear button functionality
        document.getElementById('clearButton').addEventListener('click', () => {
            formManager.resetForm();
        });

        console.log('✅ Application initialized successfully');
        
    } catch (error) {
        console.error('❌ Failed to initialize application:', error);
        document.getElementById('result').innerHTML = `
            <div class="alert alert-danger" role="alert">
                <strong>ข้อผิดพลาด:</strong> ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่อีกครั้ง<br>
                <small>รายละเอียด: ${error.message}</small>
            </div>
        `;
    }
});