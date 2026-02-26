import Time "mo:core/Time";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

actor {
  type ServiceType = {
    #airportTransfer;
    #privateChauffeur;
    #desertExperience;
    #yachtCharter;
  };

  type Enquiry = {
    id : Nat;
    fullName : Text;
    whatsappNumber : Text;
    email : Text;
    serviceRequired : ServiceType;
    arrivalDate : Text;
    arrivalTime : Text;
    pickupLocation : Text;
    dropLocation : Text;
    numberOfGuests : Nat;
    additionalNotes : Text;
    timestamp : Int;
  };

  module Enquiry {
    public func compare(a : Enquiry, b : Enquiry) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  type EnquiryInput = {
    fullName : Text;
    whatsappNumber : Text;
    email : Text;
    serviceRequired : ServiceType;
    arrivalDate : Text;
    arrivalTime : Text;
    pickupLocation : Text;
    dropLocation : Text;
    numberOfGuests : Nat;
    additionalNotes : Text;
  };

  let enquiries = Map.empty<Nat, Enquiry>();
  var enquiryCounter = 0;

  // Validate required fields
  func validateInput(input : EnquiryInput) {
    if (input.fullName.size() == 0) {
      Runtime.trap("Full name is required");
    };

    if (input.whatsappNumber.size() == 0) {
      Runtime.trap("WhatsApp number is required");
    };

    if (input.email.size() == 0) {
      Runtime.trap("Email address is required");
    };
  };

  // Submit new enquiry
  public shared ({ caller }) func submitEnquiry(input : EnquiryInput) : async () {
    validateInput(input);

    let newEnquiry : Enquiry = {
      id = enquiryCounter;
      fullName = input.fullName;
      whatsappNumber = input.whatsappNumber;
      email = input.email;
      serviceRequired = input.serviceRequired;
      arrivalDate = input.arrivalDate;
      arrivalTime = input.arrivalTime;
      pickupLocation = input.pickupLocation;
      dropLocation = input.dropLocation;
      numberOfGuests = input.numberOfGuests;
      additionalNotes = input.additionalNotes;
      timestamp = Time.now();
    };

    enquiries.add(enquiryCounter, newEnquiry);
    enquiryCounter += 1;
  };

  // Get all enquiries (admin only)
  public query ({ caller }) func getEnquiries() : async [Enquiry] {
    let enquiryList = enquiries.values().toArray();
    enquiryList.sort();
  };
};
