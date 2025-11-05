export interface TableColumn {
    id: string;
    name: string;
    type: string;
    isPrimaryKey: boolean;
    isForeignKey: boolean;
    isNullable: boolean;
    isUnique: boolean;
  }
  
  export interface TableNode {
    id: string;
    name: string;
    columns: TableColumn[];
    position: { x: number; y: number };
  }
  
  export interface Relationship {
    id: string;
    source: string;
    target: string;
    sourceColumn: string;
    targetColumn: string;
    type: 'one-to-one' | 'one-to-many' | 'many-to-many';
  } 