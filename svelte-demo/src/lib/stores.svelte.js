let count = $state(0);

export const counter = {
    get value() {
        return count;
    },
    increment() {
        count += 1;
    },
    decrement() {
        count -= 1;
    }
};