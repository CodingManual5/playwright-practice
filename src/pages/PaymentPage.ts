export default class PaymentPage {
    
        static readonly NAMEONCARD = "input[class='form-control']";
        static readonly CARDNUMBER = "input[name='card_number']";
        static readonly CVC = "input[name='cvc']";
        static readonly EXPIRATIONM = "input[name='expiry_month']";
        static readonly EXPIRATIONY = "input[name='expiry_year']";
        static readonly PAYORDERBTN = "button[data-qa='pay-button']";
        static readonly ORDERPLACED = "h2[class='title text-center']";
        static readonly SUCCESSMSG = "p[style='font-size: 20px; font-family: garamond;']";
        
}