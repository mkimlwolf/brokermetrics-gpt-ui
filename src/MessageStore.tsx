import axios from "axios";
import { create } from "zustand";

export interface Message {
    message: string,
    json: string | null, 
    isUser: boolean | null
}

export interface ChatMessage {
    role: Role
    items: MessageContent[]
}

interface Role {
    label: string
}

interface MessageContent {
    $type: string,
    text: string | null
}

interface MessageStore {
    messageHistory: ChatMessage[];
    isLoading: boolean;
    error: string | null;
    //pushMessage: (message: string) => void;
    fetchMessage: (message: string, token:string) => Promise<void>;
}


const useMessageStore = create<MessageStore>((set) => ({
    message: null,
    isLoading: false,
    messageHistory: [],
    error: null,
    // pushMessage: (message: string) => {
    //     set((state) => ({
    //         messageHistory: [...state.messageHistory, {message: message, isUser: true} as Message]
    //     }))
    // },
    fetchMessage : async (message: string, token: string) => {
        set({ isLoading: true, error: null });
        
        const headers = {
            'Access-Control-Allow-Origin': '*',
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }

        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/chat`, message, {headers})
            response.data;
            set({ messageHistory: response.data, isLoading: false });
        }
        catch (error: any) {
            set({ error: error.message, isLoading:false });
        }
    },
}));

export default useMessageStore;