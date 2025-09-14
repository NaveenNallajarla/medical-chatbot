   module.exports = [
  {
    disease: "Common Cold",
    symptoms: [
      { name: "fever", weight: 0.4 },
      { name: "cough", weight: 0.4 },
      { name: "sore throat", weight: 0.3 },
      { name: "runny nose", weight: 0.3 },
      { name: "sneezing", weight: 0.3 }
    ],
    keySymptoms: ["sore throat", "runny nose"], // for clarification
    prescription: "Rest, warm fluids, paracetamol if fever persists"
  },
  {
    disease: "Migraine",
    symptoms: [
      { name: "headache", weight: 0.6 },
      { name: "nausea", weight: 0.4 },
      { name: "vomiting", weight: 0.4 },
      { name: "sensitivity to light", weight: 0.5 },
      { name: "throbbing pain", weight: 0.5 }
    ],
    keySymptoms: ["sensitivity to light", "nausea"],
    prescription: "Ibuprofen, rest in dark room, stay hydrated"
  }
  // Add similarly for other diseases...
];
