
import {pipeline} from "@huggingface/transformers";


async function AI(text){
    const pipe = await pipeline("sentiment-analysis")
    const out = await pipe(text)
    return out
}

export default AI;