import { create } from 'zustand'
import axios from 'axios'

export interface QuizRequest {
    level: string;
    type: string;
    count: string;
    examName:string;
    description: string;
}

export interface QuizResponse {
    question: string;
    option1: string;
    option2: string;
    option3: string;
    option4: string
    correctOption: string;
}


export interface Questions {
  question: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  correctOption: string;
  selectedOption: string;
}
interface IFeedBack {
  right: Questions[]
  wrong: Questions[]
}
interface QuizStoreInfo {
    quiz: QuizResponse[] | [];
    isLoading:boolean;
    feedBack:string|""
    right:Questions[] | [];
    wrong:Questions[] | [];
    createQuestion: (data: QuizRequest) => Promise<void>
    clearQuiz:()=>void
    clearFeedBack:()=>void;
    getFeedBack:(data:IFeedBack)=>Promise<void>
    setRightAnswer:(question: Questions)=>void;
    setWrongAnswer:(question: Questions)=>void;

}

export const useQuizStore = create<QuizStoreInfo>((set,get)=>({
    quiz:[],
    isLoading:false,
    feedBack:"",
    right:[],
    wrong:[],
    createQuestion:async(data)=>{
        try {
            set({isLoading:true})
            const response = await axios.post("https://jx9yx4-3000.csb.app",data)
            if(response.status>300){
                console.log(response.data)
                return
            }
            set({right:[],wrong:[]})
            set({quiz:response.data?.questions as QuizResponse[]})
        } catch (error) {
           console.log(error) 
        }finally{
            set({isLoading:false})
        }
    },
    getFeedBack:async(data)=>{
        try {
            const response = await axios.post("https://jx9yx4-3000.csb.app/feedback",data)
            if(response.status>300)return;
            
            set({feedBack:response.data.result})
        } catch (error) {
            console.log(error)
        }
    },
    clearQuiz:()=>{
        set({quiz:[]})
    },
    clearFeedBack:()=>{
        set({feedBack:""})
    },
    setRightAnswer:(question)=>{
        const right = get().right
        set({right:[...right,question]})
    },
    setWrongAnswer:(question)=>{
        const wrong = get().right
        set({wrong:[...wrong,question]})
    }

}))