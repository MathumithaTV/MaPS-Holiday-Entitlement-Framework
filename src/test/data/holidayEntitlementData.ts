export const holidayEntitlementData = {
  calculationMethods: [
    'days worked per week',
    'hours worked per week',
    'annualised hours',
    'compressed hours',
    'shifts'
  ],

  periods: {
    fullYear: 'full-year',
    startingPartWayThrough: 'starting part way through the leave year',
    leavingPartWayThrough: 'leaving part way through the leave year',
    startingAndLeavingPartWayThrough: 'starting and leaving part way through the leave year'
  },

  fullTimeEmployee: {
    description: 'Full-time employee working 5 days',
    inputValue: '5',
    expectedResult: '28 days'
  },

  partTimeEmployee: {
    description: 'Part-time employee working 3 days',
    inputValue: '3',
    expectedResult: '16.8 days'
  },

  annualisedEmployee: {
        irregularHours: 'no',
        calculationBasis: 'annualised hours',
        employmentStartDay: '22',
        employmentStartMonth: '06',
        employmentStartYear: '2026',
        leaveYearStartDay: '01',
        leaveYearStartMonth: '01',
        leaveYearStartYear: '2026',
        expectedResult: '3.27 weeks holiday'
    },

    messageValidation: {
        irregularHours: 'no',
        calculationBasis: 'annualised hours',
        employmentStartDay: '01',
        employmentStartMonth: '01',
        employmentStartYear: '2026',
        leaveYearStartDay: '01',
        leaveYearStartMonth: '01',
        leaveYearStartYear: '2026',
    }
};