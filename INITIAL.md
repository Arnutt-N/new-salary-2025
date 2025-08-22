# Thai Government Salary Adjustment Calculator - Project Documentation

## FEATURE:

Thai government employee salary adjustment calculator based on educational qualifications, with support for multiple effective dates (1/5/2024 and 1/5/2025). The application calculates salary increases according to official government regulations for various educational degrees and professional certifications.

### Core Functionality:
- Calculate salary adjustments based on educational qualifications
- Support for multiple effective dates (1 May 2024 and 1 May 2025)
- Handle salary range limits and maximum adjustments
- Provide detailed calculation results with appropriate notices
- Support for various professional certifications (medical, dental, pharmacy, etc.)

## EXAMPLES:

The `examples/` folder contains the original implementation for the 1 May 2024 salary calculation:

### Files in examples/:
- **index.html**: Original HTML structure with Bootstrap UI and Select2 dropdown
- **script.js**: JavaScript logic for filtering data, calculating salary adjustments, and handling form submission
- **salaryData.js**: Legacy salary data structure (now replaced with salaryData.json)
- **style.css**: Custom styling for the application
- **README.md**: Basic documentation for the example implementation

### Example Use Cases:
1. **Medical Professional (4-year specialization)**: 
   - Current salary: 22,000 THB
   - Adjustment: 2,170 THB
   - New salary: 24,170 THB (within limit of 25,980 THB)

2. **Salary Limit Case**:
   - When calculated new salary exceeds the limit, the system adjusts to the maximum allowed
   - Provides a clear notice explaining the adjustment

## DOCUMENTATION:

### Data Structure Requirements:
- **salaryData.json**: JSON array-based salary data structure with complete records:
  - `id`: Unique identifier for each record
  - `docNo`: Document reference number (e.g., 2.1, 4.1)
  - `order`: Qualification category order
  - `dateEffective`: Effective date in "1/5/2024" or "1/5/2025" format
  - `yearEffective`: Year as number (2024, 2025)
  - `degreeFull`: Complete qualification description in Thai
  - `degree`: Abbreviated qualification description
  - `degreeShort`: Short qualification code (e.g., "ว.ว. 4 ปี")
  - `eduInstitute`: Institution location ("ในประเทศ" or "ต่างประเทศ")
  - `salaryMin`: Minimum salary range
  - `salaryMax`: Maximum salary range  
  - `salaryEarn`: Base adjustment amount
  - `salaryNewLimit`: Maximum allowed new salary

  **eduInstitute Values**:
  - "ในประเทศ" (Domestic institution): ~577 records
  - "ต่างประเทศ" (Foreign institution): ~237 records

### Government Regulations:
- Based on Thai government salary adjustment regulations
- Different rates for various educational qualifications
- Specific limits for each qualification category
- Annual adjustments typically effective May 1st

### UI/UX Considerations:
- Thai language interface
- Clear labeling of effective dates
- Privacy notice for salary information
- Responsive design for various devices

## OTHER CONSIDERATIONS:

### Date Range Extension Requirements:
1. **Multi-Date Support**:
   - Extend from single date (1/5/2024) to date range selection
   - Add option to select between 1/5/2024 and 1/5/2025
   - Maintain separate salary data for each effective date

2. **Data Management**:
   - JSON structure now supports both 2024 and 2025 data natively
   - Fetch single JSON file and filter by effective date
   - Maintain data integrity with structured hierarchy

3. **UI Updates Needed**:
   - Add date selector (radio buttons or dropdown) for effective date
   - Update form labels to reflect selected date
   - Modify result display to show which date's rates were applied

4. **Validation Requirements**:
   - Ensure salary ranges are appropriate for selected date
   - Handle cases where qualifications may change between years
   - Validate that current salary date matches calculation date logic

5. **Common Issues to Avoid**:
   - **Hardcoded dates**: Ensure all date references are dynamic
   - **JSON loading**: Handle async fetch operations properly with error handling
   - **Data filtering**: Must properly filter by dateEffective, docNo, order, and eduInstitute
   - **Institution types**: Handle both "ในประเทศ" and "ต่างประเทศ" qualifications
   - **Edge cases**: Handle transitions between salary ranges across years
   - **Performance**: Single JSON fetch with client-side filtering (efficient for ~814 records)

6. **Testing Considerations**:
   - Test with various qualification categories (docNo: 2.1, 4.1)
   - Test both domestic ("ในประเทศ") and foreign ("ต่างประเทศ") qualifications
   - Verify salary limit enforcement
   - Check date switching functionality (2024 vs 2025)
   - Ensure proper JSON data access and async loading
   - Test error handling for network failures
   - Validate filtering logic for multiple criteria

7. **Future Extensibility**:
   - JSON structure supports easy addition of future years (2026, 2027, etc.)
   - Metadata section tracks versions and data sources
   - Structured format accommodates regulation changes
   - Single data source for multiple integrated projects

8. **Privacy & Security**:
   - Salary data is considered personal information
   - No data storage or transmission (client-side only)
   - Clear privacy notices required