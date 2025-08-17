export interface UserCredentials {
    username: string;
    password: string;
}

export interface Product {
    name: string;
    price: string;
    description: string;
}

export interface CheckoutInfo {
    firstName: string;
    lastName: string;
    postalCode: string;
}

export interface TestData {
    users: {
        standard: UserCredentials;
        locked: UserCredentials;
        problem: UserCredentials;
        performance: UserCredentials;
    };
    products: Product[];
    checkoutInfo: CheckoutInfo;
}