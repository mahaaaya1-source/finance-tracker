export interface Transaction {
    category: string;     
    amount: number;      
    createdAt: string;    
  }
  
  export interface TransactionWithId extends Transaction {
    id: string;
  }
  