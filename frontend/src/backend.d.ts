import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface EnquiryInput {
    serviceRequired: ServiceType;
    additionalNotes: string;
    arrivalDate: string;
    arrivalTime: string;
    fullName: string;
    email: string;
    dropLocation: string;
    whatsappNumber: string;
    numberOfGuests: bigint;
    pickupLocation: string;
}
export interface Enquiry {
    id: bigint;
    serviceRequired: ServiceType;
    additionalNotes: string;
    arrivalDate: string;
    arrivalTime: string;
    fullName: string;
    email: string;
    dropLocation: string;
    whatsappNumber: string;
    timestamp: bigint;
    numberOfGuests: bigint;
    pickupLocation: string;
}
export enum ServiceType {
    yachtCharter = "yachtCharter",
    privateChauffeur = "privateChauffeur",
    desertExperience = "desertExperience",
    airportTransfer = "airportTransfer"
}
export interface backendInterface {
    getEnquiries(): Promise<Array<Enquiry>>;
    submitEnquiry(input: EnquiryInput): Promise<void>;
}
