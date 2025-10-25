
export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Sound {
  id: string;
  name: string;
  icon: string; // Emoji or icon identifier
}

export interface Resource {
    grade: string;
    links: {
        name: string;
        url: string;
    }[];
}
