import { SalesEnquiryPage } from "../../pages/sales/salesEnquiryPage";
import { SalesEnquiryFlow } from "../../flows/sales/salesEnquiryFlow";
import '@shelex/cypress-allure-plugin';
import { toCamelCase } from '../../support/utils'
// import { CommonFlow } from "../../flows/commonFlow";

let salesEnquiryPage = new SalesEnquiryPage();
let salesEnquiryFlow = new SalesEnquiryFlow();
// let commonFlow = new CommonFlow()
let credentials = Cypress.env('credentials');

let path = "cypress/fixtures/resource/salesEnquiryDetails.json"
let autoApproveConfig = "cypress/fixtures/resource/autoApproveConfig.json"


describe('Create a new sales enquiry with approval flow', () => {

    beforeEach(() => {
        cy.session('Sales Enquiry Creation Session', () => {
            cy.visit(Cypress.env('url').baseUrl);
            cy.login(credentials);
            cy.url().should('not.include', '/login');
            cy.get('body').should('not.contain', 'Login');
        },
            {
                validate() {
                    // Validate session is still active
                    cy.get('body').should('not.contain', 'Login');
                    cy.url().should('not.include', '/login'

                    );
                },
                cacheAcrossSpecs: true
            }
        );
    });

    it('should create a new sales enquiry', () => {
        cy.visit(Cypress.env('url').baseUrl);

        let sampleData: any = {
            header: 'Enquiry List',
            backToEnquiryListHeader: 'Back To Enquiry List',
            backtoSalesEnquiryHeader: 'Back To Sales Enquiry',
            createEnquiryButton: 'Create Enquiry',
            customerName: '10001 TRADING E8 AL MAHA WARE HOUSE -',
            origin: 'DUBAI',
            destination: 'CHENNAI',
            tosId: "CARRIAGE PAID",
            commodityDescription: 'Testing',
            noOfPiece: '20',
            length: '10',
            width: '10',
            height: '10',
            grossWeightPerPiece: '10',
            move: 'air',
            from: 'AACHEN',
            to: 'AABENRAA',
            carrierVessel: 'ABRAO COCHIN',
            flightNumber: 'ABRAO001',
            status: 'Planned',
            addRouteButton: 'Add Routing',
            addRoutesButton: 'Add Routings',
            valueAddedAccordion: "Value Added Services",
            createQuote: 'Create Quote'
        }

        salesEnquiryFlow.createSalesEnquiry(sampleData);
        cy.get(salesEnquiryPage.cssCantains({ tag: 'div', attribute: 'class', value: 'mat-header' }))
            .scrollIntoView()
            .invoke('text')
            .then((enquiryText: string) => {
                const trimmed = enquiryText.trim();
                const [key, value] = trimmed.split(':');
                sampleData[toCamelCase(key)] = value;

                cy.readFile(path).then((array) => {
                    array.push(sampleData);
                    cy.writeFile(path, array);
                });
            });

        cy.get(salesEnquiryPage.cssCantains({ tag: 'a span', attribute: 'class', value: 'mat-button-wrapper' }))
    });

    it('should create a Quotation', () => {
        cy.visit(Cypress.env('url').baseUrl + '/sales-enquiry').wait(2000);
        cy.readFile(path).then((array) => {
            let curr = array[array.length - 1]
            cy.readFile(autoApproveConfig).then((obj) => {

                let testData: any = {
                    curr,
                    statusLabel: 'Status',
                    header: 'Enquiry List',
                    currentStatus: 'Active',
                    createQuoteButton: 'Create Quote',
                    sendForApprovalButton: 'Send For Approval',
                    quoteCurrencyLabel: 'Quote Currency',
                    addCharge: {
                        chargeNameValue: 'ACI FILLING CHARGE',
                        unitValue: 'MIN',
                        sellPerUnit: '20',
                        costCurrencyValue: 'AED',
                        roeField: '20',
                        costPerUnitField: '20',
                        vendorValue: '004 SRL',
                    },
                    autoApprove: obj.autoApprove,
                    currStatus : obj.autoApprove ?  'Approved' : 'WaitingForApproval',
                    approveValue: 'Approve',
                    quotationLabel : 'Spot Quote Pending For Internal Approval',
                    enquiryNoSearch: 'Enquiry No',
                    approvedStatus:'Approved'

                }


                salesEnquiryFlow.createQuote(testData);

            })
        })
    });


    it('should create a Shipment', () => {
        cy.visit(Cypress.env('url').baseUrl + '/sales-enquiry').wait(2000);

        let shipmentData: any = {
            createShipment: 'Create Shipment',
            partyTab: 'Party',
            destinationAgentAccord: 'Destination Agent',
            agentNameValue: '#09DITORDINI PIERO   C. SAS',
            cargoDetailsTab: 'Cargo Details',
            PackAndDimAccord: 'Pack & Dimension Information',
            externalPackField: 'BAG(S)',
            externalPackValue: 'BAG(S)',
            shipmentStatusValue: 'Booked',
            eventPopupHeader: 'Events',
            eventNameValue: 'Cargo Received'
        }


        salesEnquiryFlow.createShipment(shipmentData)

    })
})

