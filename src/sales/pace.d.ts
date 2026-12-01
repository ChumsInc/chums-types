export interface PaceBudgetRow {
    BudgetCode: string;
    Account: string;
    Amt: string | number;
}
export interface PaceBudgetList {
    [key: string]: {
        ORIGINAL: string | number;
        REVISED: string | number;
    };
}
export interface PaceDivisionRow {
    ARDivisionNo: string;
    ARDivisionDesc: string;
    budget: string | number;
    goal: string | number;
    InvoiceTotal: string | number;
    PrevOpenOrderTotal: string | number;
    OpenOrderTotal: string | number;
    HeldOpenOrderTotal: string | number;
    Pace: string | number;
}
export interface PaceParams {
    year: string | number;
    month: string | number;
    arDivisionNo?: string | null;
    segment?: string | null;
}
export interface PaceDivisionParams extends PaceParams {
    arDivisionNo: string;
}
export interface PaceDates {
    minDate: string;
    maxDate: string;
}
export interface PaceSegmentRow extends Omit<PaceDivisionRow, 'ARDivisionDesc' | 'goal' | 'budget'> {
    Segment: string;
    Description: string | null;
    Customers: number | string;
}
export interface PaceCustomerRow extends Omit<PaceDivisionRow, 'ARDivisionDesc' | 'goal' | 'budget'> {
    CustomerNo: string;
    CustomerName: string;
}
export interface PaceResponse<T = unknown> {
    pace: T[];
}
