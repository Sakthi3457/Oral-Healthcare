export const adultQuestions = [
  {
    id: 'a1',
    text: 'How many natural teeth do you have?',
    type: 'single',
    options: ['No natural teeth', '1-9 teeth', '10-19 teeth', '20 teeth or more']
  },
  {
    id: 'a2',
    text: 'During the past 12 months, did your teeth or mouth cause any pain or discomfort?',
    type: 'single',
    options: ['Yes', 'No', "Don't know"]
  },
  {
    id: 'a3',
    text: 'Do you have any removable dentures?',
    type: 'single',
    options: ['None', 'Partial denture', 'Full upper/lower denture', 'Both partial and full']
  },
  {
    id: 'a4',
    text: 'How would you describe the state of your teeth and gums?',
    type: 'single',
    options: ['Excellent', 'Very good', 'Good', 'Average', 'Poor', 'Very poor', "Don't know"]
  },
  {
    id: 'a5',
    text: 'How often do you clean your teeth?',
    type: 'single',
    options: ['Never', 'Once a month', '2-3 times a month', 'Once a week', '2-3 times a week', 'Once a day', 'Twice or more a day']
  },
  {
    id: 'a6',
    text: 'Do you use any of the following to clean your teeth? (Select all that apply)',
    type: 'multiple',
    options: ['Toothbrush', 'Wooden/Plastic toothpicks', 'Thread (dental floss)', 'Charcoal', 'Chewstick/miswak', 'Other']
  },
  {
    id: 'a7',
    text: 'Do you use toothpaste to clean your teeth?',
    type: 'single',
    options: ['Yes', 'No']
  },
  {
    id: 'a8',
    text: 'Do you use a toothpaste that contains fluoride?',
    type: 'single',
    options: ['Yes', 'No', "Don't know"]
  },
  {
    id: 'a9',
    text: 'Because of the state of your teeth or mouth, how often have you experienced difficulty biting or chewing foods during the past 12 months?',
    type: 'single',
    options: ['Very often', 'Fairly often', 'Sometimes', 'No', "Don't know"]
  },
  {
    id: 'a10',
    text: 'How often do you eat or drink sweet foods (biscuits, cakes, candy, soft drinks, tea/coffee with sugar)?',
    type: 'single',
    options: ['Several times a day', 'Every day', 'Several times a week', 'Once a week', 'Several times a month', 'Never']
  }
];

export const childrenQuestions = [
  {
    id: 'c1',
    text: 'How would you describe the health of your teeth and gums?',
    type: 'single',
    options: ['Excellent', 'Very good', 'Good', 'Average', 'Poor', 'Very poor', "Don't know"]
  },
  {
    id: 'c2',
    text: 'How often during the past 12 months did you have toothache or feel discomfort due to your teeth?',
    type: 'single',
    options: ['Often', 'Occasionally', 'Rarely', 'Never', "Don't know"]
  },
  {
    id: 'c3',
    text: 'How often did you go to the dentist during the past 12 months?',
    type: 'single',
    options: ['More than four times', 'Four times', 'Three times', 'Twice', 'Once', 'I had no visit', 'Never received dental care', "Don't know"]
  },
  {
    id: 'c4',
    text: 'What was the reason for your last visit to the dentist?',
    type: 'single',
    options: ['Pain or trouble with teeth/gums', 'Treatment or follow-up', 'Routine check-up', "Don't know / Don't remember"]
  },
  {
    id: 'c5',
    text: 'How often do you clean your teeth?',
    type: 'single',
    options: ['Never', 'Once a month', '2-3 times a month', 'Once a week', '2-3 times a week', 'Once a day', 'Twice or more a day']
  },
  {
    id: 'c6',
    text: 'Do you use any of the following to clean your teeth or gums? (Select all that apply)',
    type: 'multiple',
    options: ['Toothbrush', 'Wooden/Plastic toothpicks', 'Thread (dental floss)', 'Charcoal', 'Chewstick/miswak', 'Other']
  },
  {
    id: 'c7',
    text: 'Do you use toothpaste to clean your teeth?',
    type: 'single',
    options: ['Yes', 'No']
  },
  {
    id: 'c8',
    text: 'Because of the state of your teeth, how often have you experienced difficulty biting hard foods or chewing?',
    type: 'single',
    options: ['Very often', 'Fairly often', 'Sometimes', 'No', "Don't know"]
  },
  {
    id: 'c9',
    text: 'Did toothache or discomfort cause you to miss classes at school or miss school for whole days?',
    type: 'single',
    options: ['Very often', 'Fairly often', 'Sometimes', 'No', "Don't know"]
  },
  {
    id: 'c10',
    text: 'How often do you eat or drink sweet foods (candy, biscuits, soft drinks)?',
    type: 'single',
    options: ['Several times a day', 'Every day', 'Several times a week', 'Once a week', 'Several times a month', 'Never']
  }
];

export const calculateRisk = (answers, type) => {
  // A simple algorithm to calculate risk based on answers
  let score = 0;
  
  Object.values(answers).forEach(ans => {
    const text = String(ans).toLowerCase();
    
    // High risk indicators
    if (['poor', 'very poor', 'never', 'very often', 'fairly often', 'several times a day', 'often'].includes(text) || text.includes('pain')) {
      score += 3;
    }
    // Medium risk indicators
    else if (['average', 'sometimes', 'every day', 'occasionally', 'once a day', 'no natural teeth'].includes(text) || text.includes('treatment')) {
      score += 2;
    }
    // Low risk indicators
    else if (['excellent', 'very good', 'good', 'twice or more a day', 'rarely', 'never (for sweets)'].includes(text) || text.includes('routine')) {
      score += 0;
    } else {
      score += 1;
    }
  });

  if (score >= 15) return 'High';
  if (score >= 8) return 'Medium';
  return 'Low';
};
