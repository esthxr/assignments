function first<T>(items: T[]): T | undefined {
    return items[0];
} 

console.log(first([1, 2, 3])); // Output: 1
console.log(first(['a', 'b', 'c'])); // Output: 'a'
console.log(first([])); // Output: undefined

type ApiResponse<T> = {
    data: T;
    success: boolean;
    statusCode: number;
    requestUrl: string;
}

type UserType = {
    name: string;
    age: number;
}

type UserResponse = ApiResponse<UserType>;

type Product  = {
    id: number;
    name: string;
    price: number;
}

type ProductResponse = ApiResponse<Product>;