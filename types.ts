
export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
}

// Added missing Message interface to support the chat assistant history
export interface Message {
  role: 'user' | 'model';
  text: string;
}
