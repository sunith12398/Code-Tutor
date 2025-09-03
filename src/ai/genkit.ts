import {genkit} from 'genkit';

// By removing the googleAI() plugin and any default model, 
// Genkit is no longer configured to use any specific AI provider.
// You will need to add a new plugin or custom logic here to connect 
// to your open-source AI model.
export const ai = genkit({
  plugins: [],
});
