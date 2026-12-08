export { cn } from "cn"

export function converToPlainObject<T>(value: T): T {
    return JSON.parse(JSON.stringify(value));
}

export function formatNumberWithDecimal(number: number): string {
    const [int, decimal] = number.toString().split('.');
    return decimal ? `${int}.${decimal.padEnd(2, '0')}` : `${int}.00`;
}

// handling errors
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function formattingErros(error: any): string {
    
    if (error.name === 'ZodError') {
        const errorsArray = error.issues.map((issue: any) => issue.message)

        return errorsArray.join('. ');
        
    } else if (error.name === 'PrismaClientKnownRequestError' && error.code === 'P2002') {
       
        const target = error.meta?.target;

            const field = Array.isArray(target)
            ? target.join(', ')
            : typeof target === 'string'
                ? target
                : 'Field';

            return (
            field.charAt(0).toUpperCase() +
            field.slice(1) +
            ' already exists.'
            );
    } else {
        return typeof error.message === 'string' ? error.message : JSON.stringify(error.message)
    }
}