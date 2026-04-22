const OpenAI = require('openai');

// Initialize OpenAI conditionally depending on whether key exists
let openaiClient;
if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
  openaiClient = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

// @desc    Analyze symptoms using AI
// @route   POST /api/ai/analyze-symptoms
// @access  Private
const analyzeSymptoms = async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms || symptoms.trim() === '') {
      return res.status(400).json({ message: 'Please provide symptoms for analysis.' });
    }

    // Try using real OpenAI completion if api key is valid
    if (openaiClient) {
      try {
        const response = await openaiClient.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [
            {"role": "system", "content": "You are a helpful medical assistant. Based on the user's symptoms, suggest possible general diseases and recommend a doctor specialization. Format the response cleanly. DO NOT provide an absolute medical diagnosis, only suggestions."},
            {"role": "user", "content": `My symptoms are: ${symptoms}`}
          ],
        });

        const aiResponseText = response.choices[0].message.content;
        
        // We do a simple extraction/mock wrapper since the prompt response is free-form
        return res.status(200).json({
          analysis: aiResponseText,
          // We will extract random specializations or just provide a generic suggestion
          recommendedSpecializations: ["General Physician"] // simplified for demo
        });

      } catch (err) {
        console.error("OpenAI API error:", err);
        // Fallback to mock if API call fails
      }
    }

    // MOCK RESPONSE
    console.log("Using Mock AI Response for symptoms:", symptoms);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    let recommended = ["General Physician"];
    let diseases = ["Common Cold", "Flu"];
    let analysis = "Based on your symptoms, it sounds like you might be experiencing a common viral infection. Please ensure you stay hydrated and get plenty of rest.";

    const s = symptoms.toLowerCase();
    if (s.includes("heart") || s.includes("chest pain") || s.includes("breath")) {
      recommended = ["Cardiologist"];
      diseases = ["Angina", "Heart Disease"];
      analysis = "Chest pain and breathing issues can be serious. It is highly recommended to consult a Cardiologist immediately to rule out any cardiac issues.";
    } else if (s.includes("skin") || s.includes("rash") || s.includes("itch")) {
      recommended = ["Dermatologist"];
      diseases = ["Allergic Reaction", "Eczema", "Dermatitis"];
      analysis = "Skin symptoms often indicate an allergic reaction or dermatitis. A Dermatologist can help identify the exact cause providing proper topical treatments.";
    } else if (s.includes("headache") || s.includes("migraine") || s.includes("dizzy")) {
      recommended = ["Neurologist", "General Physician"];
      diseases = ["Migraine", "Tension Headache"];
      analysis = "Frequent or severe headaches should be evaluated by a healthcare professional. It is advisable to consult a Neurologist for chronic or severe instances.";
    }

    res.status(200).json({
      analysis,
      possibleDiseases: diseases,
      recommendedSpecializations: recommended
    });

  } catch (error) {
    res.status(500).json({ message: 'Failed to analyze symptoms', error: error.message });
  }
};

module.exports = {
  analyzeSymptoms
};
