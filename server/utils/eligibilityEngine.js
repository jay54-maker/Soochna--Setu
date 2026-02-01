// Rule-based eligibility engine
// Returns explainable output with matched and failed conditions

const incomeSlabValues = {
  'below-1l': 100000,
  '1l-2.5l': 250000,
  '2.5l-5l': 500000,
  '5l-8l': 800000,
  'above-8l': 1000000
};

const checkEligibility = (scheme, userProfile) => {
  const matchedConditions = [];
  const failedConditions = [];

  for (const rule of scheme.eligibilityRules) {
    const result = evaluateRule(rule, userProfile);
    
    if (result.passed) {
      matchedConditions.push({
        field: rule.field,
        rule: rule,
        userValue: result.userValue,
        requiredValue: rule.value,
        description: rule.description,
        descriptionHi: rule.descriptionHi,
        descriptionTa: rule.descriptionTa
      });
    } else {
      failedConditions.push({
        field: rule.field,
        rule: rule,
        userValue: result.userValue,
        requiredValue: rule.value,
        description: rule.description,
        descriptionHi: rule.descriptionHi,
        descriptionTa: rule.descriptionTa,
        reason: result.reason
      });
    }
  }

  return {
    eligible: failedConditions.length === 0,
    matchedConditions,
    failedConditions
  };
};

const evaluateRule = (rule, userProfile) => {
  const { field, operator, value } = rule;
  let userValue = userProfile[field];
  let compareValue = value;

  // Handle income slab comparison
  if (field === 'incomeSlab') {
    userValue = incomeSlabValues[userProfile.incomeSlab] || 0;
    if (typeof value === 'string') {
      compareValue = incomeSlabValues[value] || 0;
    }
  }

  // Handle age field
  if (field === 'age') {
    userValue = parseInt(userProfile.age) || 0;
  }

  // Handle boolean fields
  if (field === 'disability' || field === 'minority') {
    userValue = userProfile[field] === true || userProfile[field] === 'yes';
    compareValue = value === true || value === 'yes';
  }

  let passed = false;
  let reason = '';

  switch (operator) {
    case 'eq':
      passed = userValue === compareValue;
      reason = `Required: ${value}, Your value: ${userProfile[field]}`;
      break;
    case 'neq':
      passed = userValue !== compareValue;
      reason = `Must not be: ${value}, Your value: ${userProfile[field]}`;
      break;
    case 'in':
      passed = Array.isArray(value) && value.includes(userValue);
      reason = `Required one of: ${value.join(', ')}, Your value: ${userProfile[field]}`;
      break;
    case 'nin':
      passed = Array.isArray(value) && !value.includes(userValue);
      reason = `Must not be: ${value.join(', ')}, Your value: ${userProfile[field]}`;
      break;
    case 'lte':
      passed = userValue <= compareValue;
      reason = `Required: <= ${value}, Your value: ${userProfile[field]}`;
      break;
    case 'gte':
      passed = userValue >= compareValue;
      reason = `Required: >= ${value}, Your value: ${userProfile[field]}`;
      break;
    case 'lt':
      passed = userValue < compareValue;
      reason = `Required: < ${value}, Your value: ${userProfile[field]}`;
      break;
    case 'gt':
      passed = userValue > compareValue;
      reason = `Required: > ${value}, Your value: ${userProfile[field]}`;
      break;
    default:
      reason = 'Unknown operator';
  }

  return { passed, userValue: userProfile[field], reason };
};

module.exports = { checkEligibility, evaluateRule };
