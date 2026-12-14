export interface Module1TestData {
    Skill1 : string;
    Skill2 : string;
    Skill3 : string;
}

// Here converting these Module1TestData into TestData
export interface TestData {
    Module1TestData?: Module1TestData;
}