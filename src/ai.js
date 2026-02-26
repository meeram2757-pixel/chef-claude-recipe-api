import { HfInference } from "@huggingface/inference"

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients
and suggests a recipe. Format the response in markdown.
`
// const hf = new HfInference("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")

// const hf = new HfInference(import.meta.env.VITE_HF_ACCESS_TOKEN)
// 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
const hf = new HfInference(import.meta.env.VITE_HF_ACCESS_TOKEN)

export async function getRecipeFromMistral(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ")

    try {
        const response = await hf.chatCompletion({
            // model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
            // model: "mistralai/Mistral-7B-Instruct-v0.2",
            // model: "mistralai/Mistral-7B-Instruct-v0.3",
            // model: "HuggingFaceH4/zephyr-7b-beta",
            model: "meta-llama/Llama-3.2-3B-Instruct",
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                {
                    role: "user",
                    content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`
                }
            ],
            max_tokens: 1024,
        })

        return response.choices[0].message.content

    } catch (err) {
        console.error("HF API Error:", err.message)
    }
}
