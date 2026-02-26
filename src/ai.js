// const hf = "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"

// export async function getRecipeFromMistral(ingredientsArr) {
//     const ingredientsString = ingredientsArr.join(", ")
//     try {
//         const response = await hf.chatCompletion({
//             model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
//             messages: [
//                 { role: "system", content: SYSTEM_PROMPT },
//                 { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
//             ],
//             max_tokens: 1024,
//         })
//         return response.choices[0].message.content
//     } catch (err) {
//         console.error(err.message)
//     }
// }

// const hf = new HfInference(process.env.HF_ACCESS_TOKEN)
// const hf = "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"
// import { HfInference } from '@huggingface/inference'


// const SYSTEM_PROMPT = `You are an assistant that receives a list of ingredients 
// and suggests a recipe. Format the response in markdown.`

// const hf = new HfInference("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")


// export async function getRecipeFromMistral(ingredientsArr) {
//     const ingredientsString = ingredientsArr.join(", ")
//     try {
//         const response = await hf.chatCompletion({
//             model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
//             messages: [
//                 { role: "system", content: SYSTEM_PROMPT },
//                 { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
//             ],
//             max_tokens: 1024,
//         })
//         return response.choices[0].message.content
//     } catch (err) {
//         console.error(err.message)
//     }
// }
import { HfInference } from "@huggingface/inference"

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients
and suggests a recipe. Format the response in markdown.
`

const hf = new HfInference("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")

export async function getRecipeFromMistral(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ")

    try {
        const response = await hf.chatCompletion({
            // model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
            model: "mistralai/Mistral-7B-Instruct-v0.2",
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

// import { HfInference } from "@huggingface/inference"

// const SYSTEM_PROMPT = `
// You are an assistant that receives a list of ingredients
// and suggests a recipe. Format the response in markdown.
// `

// const hf = new HfInference("YOUR_API_KEY") // ⚠️ Never expose real key in frontend

// export async function getRecipeFromMistral(ingredientsArr) {
//     const ingredientsString = ingredientsArr.join(", ")

//     const fullPrompt = `
// ${SYSTEM_PROMPT}

// User: I have ${ingredientsString}. Please give me a recipe you'd recommend I make!
// Assistant:
// `

//     try {
//         const response = await hf.textGeneration({
//             model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
//             inputs: fullPrompt,
//             parameters: {
//                 max_new_tokens: 1024,
//                 temperature: 0.7,
//             }
//         })

//         return response.generated_text

//     } catch (err) {
//         console.error("HF API Error:", err)
//     }
// }
